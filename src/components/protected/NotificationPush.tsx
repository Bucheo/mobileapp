import { useQueryClient } from '@tanstack/react-query';
import Constants, { ExecutionEnvironment } from 'expo-constants';
import * as Device from 'expo-device';
import type { NotificationResponse } from 'expo-notifications';
import { router, useRootNavigationState } from 'expo-router';
import { useEffect } from 'react';
import { AppState, Platform } from 'react-native';

import { ApiError } from '@/api/client';
import { getAppointmentReminder, getNotification, NOTIFICATION_KEY, readNotification } from '@/api/user/notification.api';
import { notificationDestination } from '@/lib/notificationRoute';
import { savePushDevice } from '@/lib/pushDevice';

export default function NotificationPush() {
    const navigationReady = Boolean(useRootNavigationState()?.key);
    const client = useQueryClient();

    useEffect(() => {
        if (!navigationReady || Platform.OS === 'web' || !Device.isDevice
            || Constants.executionEnvironment === ExecutionEnvironment.StoreClient) return;

        const controller = new AbortController();
        const { signal } = controller;
        const cleanup: (() => void)[] = [];
        const handled = new Set<string>();

        const refresh = () => void client.invalidateQueries({ queryKey: NOTIFICATION_KEY });
        void import('expo-notifications').then(async (notifications) => {
            if (signal.aborted) return;
            notifications.setNotificationHandler({
                handleNotification: async () => ({
                    shouldShowBanner: true, shouldShowList: true, shouldPlaySound: true, shouldSetBadge: false,
                }),
            });

            async function open(response: NotificationResponse | null) {
                const request = response?.notification.request;
                if (!request || handled.has(request.identifier)) return;
                const data = request.content.data;
                const reminder = data?.reminderKind === 'SAME_DAY' || data?.reminderKind === 'ONE_HOUR';
                const id = reminder ? data.reservationId : data?.notificationId;
                if (typeof id !== 'number' || !Number.isSafeInteger(id) || id <= 0) return;
                handled.add(request.identifier);

                const clearResponse = () => {
                    if (notifications.getLastNotificationResponse()?.notification.request.identifier === request.identifier) {
                        notifications.clearLastNotificationResponse();
                    }
                };
                try {
                    // 리마인더는 현재 예약을 조회하고, 저장된 알림은 공유 알림함에서 읽음 처리합니다.
                    let link: string | null;
                    if (reminder) {
                        ({ link } = await getAppointmentReminder(id, signal));
                    } else {
                        const item = await getNotification(id, signal);
                        link = item.link;
                        if (!item.read) await readNotification(id, signal);
                    }
                    if (signal.aborted) return;
                    clearResponse();
                    refresh();
                    const destination = notificationDestination(link);
                    if (destination?.queryKey) void client.invalidateQueries({ queryKey: destination.queryKey });
                    if (destination) router.push(destination.href);
                } catch (error) {
                    if (signal.aborted) return;
                    if (error instanceof ApiError && error.status === 404) {
                        clearResponse();
                        return;
                    }
                    handled.delete(request.identifier);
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
                    name: '검진·연결 알림', importance: notifications.AndroidImportance.HIGH,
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
            if (__DEV__ && !signal.aborted) console.warn('NESTEP 푸시를 등록하지 못했어요.');
        });
        return () => {
            controller.abort();
            cleanup.forEach(dispose => dispose());
        };
    }, [client, navigationReady]);

    return null;
}
