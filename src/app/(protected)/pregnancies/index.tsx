import { useQuery } from '@tanstack/react-query';
import { Redirect, type Href } from 'expo-router';

import { getCurrentPregnancyApi } from '@/api/pregnancies/pregnancy.api';
import Loading from '@/components/common/Loading';
import MyHomeView from '@/components/protected/my/MyHomeView';
import { useDefaultMother } from '@/hooks/pregnancy/useDefaultMother';
import { shouldRetry } from '@/lib/query';

/** 임신 정보가 없는 홈 화면. 연결된 산모가 있으면 그 산모의 홈(읽기 전용)을 대신 보여 줍니다. */
export default function PregnanciesScreen() {
    const current = useQuery({
        queryKey: ['current-pregnancy'],
        queryFn: async () => (await getCurrentPregnancyApi()).data,
        // 방금 등록한 임신이 있는데 산모 화면으로 보내지 않도록 들어올 때마다 확인합니다.
        refetchOnMount: 'always',
        retry: shouldRetry,
    });
    const { defaultPregnancyId, isPending } = useDefaultMother();

    if (!current.isFetchedAfterMount || isPending) return <Loading />;
    if (current.data === null && defaultPregnancyId !== undefined) {
        return <Redirect href={`/pregnancies/${defaultPregnancyId}` as Href} />;
    }
    return <MyHomeView />;
}
