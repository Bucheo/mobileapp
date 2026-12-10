import { Ionicons } from '@expo/vector-icons';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { router, useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { AppState, Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { getNotifications, NOTIFICATION_KEY, readNotification, type UserNotification } from '@/api/user/notification.api';
import PullToRefresh from '@/components/common/PullToRefresh';
import { notificationDestination } from '@/lib/notificationRoute';
import { colors } from '@/styles/tokens';

const stamp = new Intl.DateTimeFormat('ko-KR', { timeZone: 'Asia/Seoul', dateStyle: 'medium', timeStyle: 'short' });

export default function NotificationHistory() {
    const [page, setPage] = useState(1);
    const client = useQueryClient();
    const history = useQuery({
        queryKey: [...NOTIFICATION_KEY, page],
        queryFn: ({ signal }) => getNotifications(page, signal),
    });
    useFocusEffect(useCallback(() => {
        const refresh = () => void client.invalidateQueries({ queryKey: NOTIFICATION_KEY });
        refresh();
        const subscription = AppState.addEventListener('change', state => { if (state === 'active') refresh(); });
        const interval = setInterval(() => { if (AppState.currentState === 'active') refresh(); }, 60_000);
        return () => {
            clearInterval(interval);
            subscription.remove();
        };
    }, [client]));

    const read = useMutation({
        mutationFn: (id: number) => readNotification(id),
        onSuccess: () => client.invalidateQueries({ queryKey: NOTIFICATION_KEY }),
    });
    function open(item: UserNotification) {
        if (!item.read) read.mutate(item.id);
        const destination = notificationDestination(item.link);
        if (!destination) return;
        if (destination.queryKey) void client.invalidateQueries({ queryKey: destination.queryKey });
        router.push(destination.href);
    }

    return (
        <SafeAreaView className="flex-1 bg-surface">
            <View className="flex-row items-center gap-3 border-b border-outline px-4 py-3">
                <Pressable accessibilityRole="button" accessibilityLabel="뒤로" hitSlop={8}
                    onPress={() => router.canGoBack() ? router.back() : router.replace('/')}>
                    <Ionicons name="chevron-back" size={24} color={colors.ink} />
                </Pressable>
                <Text accessibilityRole="header" className="font-pretendard-extrabold text-xl text-ink">알림 기록</Text>
            </View>
            <ScrollView contentContainerClassName="gap-3 px-5 py-5" refreshControl={<PullToRefresh />}>
                {history.isPending && <Text className="font-pretendard text-muted">알림을 불러오는 중이에요.</Text>}
                {history.isError && <Pressable accessibilityRole="button" onPress={() => void history.refetch()}>
                    <Text className="font-pretendard-bold text-brand-deep">알림을 불러오지 못했어요. 다시 시도</Text>
                </Pressable>}
                {read.isError && <Text accessibilityRole="alert" className="font-pretendard text-muted">읽음 상태를 저장하지 못했어요.</Text>}
                {history.data?.items.length === 0 && <Text className="font-pretendard text-muted">알림 기록이 없어요.</Text>}
                {history.data?.items.map(item => (
                    <Pressable key={item.id} accessibilityRole="button" onPress={() => open(item)}
                        disabled={item.read && !notificationDestination(item.link)}
                        className={`rounded-2xl border border-outline p-4 active:opacity-70 ${item.read ? 'bg-surface' : 'bg-mint'}`}>
                        <View className="flex-row flex-wrap items-center gap-2">
                            <Text className="font-pretendard-bold text-base text-ink">{item.title}</Text>
                            {!item.read && <Text className="font-pretendard-bold text-xs text-brand-deep">안 읽음</Text>}
                        </View>
                        <Text className="mt-1 font-pretendard text-sm text-ink">{item.body}</Text>
                        <Text className="mt-2 font-pretendard text-xs text-muted">{stamp.format(new Date(item.created_at))}</Text>
                    </Pressable>
                ))}
                {(page > 1 || history.data?.has_more) && <View className="mt-2 flex-row items-center justify-end gap-4">
                    <Pressable accessibilityRole="button" onPress={() => setPage(page - 1)} disabled={page === 1}>
                        <Text className={page === 1 ? 'text-muted' : 'text-brand-deep'}>이전</Text>
                    </Pressable>
                    <Text className="text-ink">{page}</Text>
                    <Pressable accessibilityRole="button" onPress={() => setPage(page + 1)} disabled={!history.data?.has_more}>
                        <Text className={history.data?.has_more ? 'text-brand-deep' : 'text-muted'}>다음</Text>
                    </Pressable>
                </View>}
            </ScrollView>
        </SafeAreaView>
    );
}
