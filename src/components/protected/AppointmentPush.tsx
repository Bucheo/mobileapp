import { useQueryClient } from '@tanstack/react-query';
import Constants, { ExecutionEnvironment } from 'expo-constants';
import * as Device from 'expo-device';
import type { NotificationResponse } from 'expo-notifications';
import { router, useRootNavigationState } from 'expo-router';
import { useEffect } from 'react';
import { AppState, Platform } from 'react-native';

import { getNotification, NOTIFICATION_KEY, readNotification } from '@/api/user/notification.api';
import { notificationRoute } from '@/lib/notificationRoute';
import { savePushDevice } from '@/lib/pushDevice';

export default function AppointmentPush() {
    const navigationReady = Boolean(useRootNavigationState()?.key);
    const client = useQueryClient();

    useEffect(() => {
        if (!navigationReady || Platform.OS === 'web' || !Device.isDevice
            || Constants.executionEnvironment === ExecutionEnvironment.StoreClient) return;

        const controller = new AbortController();
        const { signal } = controller;
        const cleanup: (() => void)[] = [];
        const handled = new Set<number>();

        const refresh = () => void client.invalidateQueries({ queryKey: NOTIFICATION_KEY });
        void import('expo-notifications').then(async (notifications) => {
            if (signal.aborted) return;
            notifications.setNotificationHandler({
                handleNotification: async () => ({
                    shouldShowBanner: true, shouldShowList: true, shouldPlaySound: true, shouldSetBadge: false,
                }),
            });

            async function open(response: NotificationResponse | null) {
                const value: unknown = response?.notification.request.content.data?.notificationId;
                const id = typeof value === 'number' ? value : NaN;
                if (!Number.isSafeInteger(id) || id <= 0 || handled.has(id)) return;
                handled.add(id);
                try {
                    // 푸시 payload의 경로를 사용하지 않고 로그인한 사람의 알림을 다시 조회합니다.
                    const item = await getNotification(id, signal);
                    const route = notificationRoute(item.link);
                    if (!item.read) await readNotification(id, signal);
                    if (signal.aborted) return;
                    const last = notifications.getLastNotificationResponse();
                    if (last?.notification.request.identifier === response?.notification.request.identifier) {
                        notifications.clearLastNotificationResponse();
                    }
                    refresh();
                    if (route) router.push(route);
                } catch {
                    handled.delete(id);
                }
            }

            const responses = notifications.addNotificationResponseReceivedListener(open);
            const received = notifications.addNotificationReceivedListener(refresh);
            const appState = AppState.addEventListener('change', state => {
                if (state === 'active') {
                    refresh();
                    void open(notifications.getLastNotificationResponse());
                }
            });
            cleanup.push(() => responses.remove(), () => received.remove(), () => appState.remove());
            void open(notifications.getLastNotificationResponse());

            if (Platform.OS === 'android') {
                await notifications.setNotificationChannelAsync('appointments', {
                    name: '검진 방문 일정', importance: notifications.AndroidImportance.HIGH,
                });
            }
            let permission = await notifications.getPermissionsAsync();
            if (!permission.granted && permission.canAskAgain && !signal.aborted) {
                permission = await notifications.requestPermissionsAsync();
            }
            const projectId = Constants.easConfig?.projectId ?? Constants.expoConfig?.extra?.eas?.projectId;
            if (!permission.granted || !projectId || signal.aborted) return;
            const { data } = await notifications.getExpoPushTokenAsync({ projectId });
            if (!signal.aborted) await savePushDevice(data, signal);
        }).catch(() => {
            if (__DEV__ && !signal.aborted) console.warn('검진 일정 푸시를 등록하지 못했어요.');
        });
        return () => {
            controller.abort();
            cleanup.forEach(dispose => dispose());
        };
    }, [client, navigationReady]);

    return null;
}
