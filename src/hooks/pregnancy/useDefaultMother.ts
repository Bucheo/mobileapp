import AsyncStorage from '@react-native-async-storage/async-storage';
import { useQuery, useQueryClient } from '@tanstack/react-query';

import { getMyDashboardApi } from '@/api/user/user.api';
import { shouldRetry } from '@/lib/query';
import type { MyDashboard } from '@/types/user/user.type';

// 서버에 저장 API 가 없어 기기에 계정별로 보관합니다.
const storageKey = (userCode: string) => `default-mother:${userCode}`;

const connectedAt = (item: MyDashboard['linked'][number]) => (item.approved_at ? Date.parse(item.approved_at) : 0);

/**
 * 보호자가 기본으로 보는 산모의 임신입니다.
 * 직접 고른 산모가 있으면 그 산모, 없거나 연결이 끊겼으면 가장 최근에 연결된 산모입니다.
 */
export function useDefaultMother() {
    const queryClient = useQueryClient();
    const dashboard = useQuery({
        queryKey: ['my-dashboard'],
        queryFn: ({ signal }) => getMyDashboardApi(signal),
        retry: shouldRetry,
    });
    const userCode = dashboard.data?.profile.user_code;
    const saved = useQuery({
        queryKey: ['default-mother', userCode],
        queryFn: async () => Number(await AsyncStorage.getItem(storageKey(userCode as string))) || null,
        enabled: userCode !== undefined,
        staleTime: Infinity,
    });

    const linked = dashboard.data?.linked ?? [];
    const latest = [...linked].sort((a, b) => connectedAt(b) - connectedAt(a) || b.id - a.id)[0];
    const selected = linked.find((item) => item.pregnancy.id === saved.data) ?? latest;

    const setDefaultMother = async (pregnancyId: number) => {
        if (userCode === undefined) return;
        await AsyncStorage.setItem(storageKey(userCode), String(pregnancyId));
        queryClient.setQueryData(['default-mother', userCode], pregnancyId);
    };

    return {
        defaultPregnancyId: selected?.pregnancy.id,
        isPending: dashboard.isPending || (userCode !== undefined && saved.isPending),
        setDefaultMother,
    };
}
