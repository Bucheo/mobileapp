import { useQuery } from '@tanstack/react-query';
import { router } from 'expo-router';
import { useEffect, useMemo } from 'react';
import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { getCurrentPregnancyApi, getPregnancyFetusesApi, updatePregnancyApi } from '@/api/pregnancies/pregnancy.api';
import ErrorComponent from '@/components/common/ErrorComponent';
import Loading from '@/components/common/Loading';
import { buildUpdateRequest, toFormValues, type NewFormValues } from '@/lib/protected/pregnancy/newForm';
import { layout } from '@/styles/tokens';
import type { FetusVO, PregnancyVO } from '@/types/pregnancy/pregnancy.type';

import PregnancyForm, { PregnancyFormHeader } from '../new/PregnancyForm';

const HEADER_TITLE = '임신 정보 수정';

type LoadResult =
    | { kind: 'redirect'; href: '/pregnancies/new' | `/pregnancies/${number}/update` }
    | { kind: 'ended' }
    | { kind: 'ready'; pregnancy: PregnancyVO; fetuses: FetusVO[] };

/** 현재 임신 정보와 태아 목록을 불러옵니다. 이 주소에서 수정할 수 없으면 이동할 곳을 돌려줍니다. */
const loadUpdateTarget = async (pregnancyId: string): Promise<LoadResult> => {
    const { data: pregnancy } = await getCurrentPregnancyApi();
    // 등록된 임신 정보가 없으면 등록 화면으로, 다른 임신의 수정 주소로 들어왔다면 내 임신 수정 화면으로 보냅니다.
    if (!pregnancy) return { kind: 'redirect', href: '/pregnancies/new' };
    if (String(pregnancy.id) !== pregnancyId) return { kind: 'redirect', href: `/pregnancies/${pregnancy.id}/update` };
    // 출산·종료된 임신은 서버가 수정을 막으므로 미리 안내합니다.
    if (pregnancy.pregnancy_status !== 'PREBIRTH' || pregnancy.pregnancy_ended_on !== null) return { kind: 'ended' };

    const fetuses = await getPregnancyFetusesApi(pregnancy.id);
    return { kind: 'ready', pregnancy, fetuses };
};

/** 로딩·오류 상태에서도 헤더(뒤로 가기)는 보여 줍니다. */
function StatusFrame({ children }: { children: React.ReactNode }) {
    const insets = useSafeAreaInsets();
    return (
        <View className="flex-1 items-center bg-white" style={{ paddingTop: insets.top }}>
            <View style={{ width: '100%', maxWidth: layout.maxWidth }}>
                <PregnancyFormHeader title={HEADER_TITLE} />
                {children}
            </View>
        </View>
    );
}

/** 불러온 임신 정보로 폼을 채우고 PUT 요청을 보냅니다. */
function UpdateFormBody({ pregnancy, fetuses }: { pregnancy: PregnancyVO; fetuses: FetusVO[] }) {
    const initialValues = useMemo(() => toFormValues(pregnancy, fetuses), [pregnancy, fetuses]);
    // 이미 등록된 태아만 id 를 보내야 하므로 서버에서 받은 태아 id 를 기억합니다.
    const existingIds = useMemo(() => new Set(fetuses.map((fetus) => fetus.id)), [fetuses]);

    const handleSubmit = async (values: NewFormValues) => {
        const built = buildUpdateRequest(values, pregnancy, existingIds);
        if ('error' in built) throw new Error(built.error);

        await updatePregnancyApi(pregnancy.id, built.dto);
        // 수정 화면이 히스토리에 남지 않도록 replace 로 상세 화면에 돌아갑니다.
        router.replace(`/pregnancies/${pregnancy.id}`);
    };

    return (
        <PregnancyForm
            headerTitle={HEADER_TITLE}
            heading="임신 정보를 수정해 주세요"
            description="등록된 임신 정보를 최신 상태로 바꿀 수 있어요."
            submitLabel="저장하기"
            initialValues={initialValues}
            onSubmit={handleSubmit}
        />
    );
}

/** 임신 정보 수정 화면 (웹 프론트의 /pregnancies/[pregnancyId]/update 와 같은 항목·규칙) */
export default function PregnancyUpdateForm({ pregnancyId }: { pregnancyId: string }) {
    const { data, error, isPending, refetch } = useQuery({
        queryKey: ['pregnancy-update', pregnancyId],
        queryFn: () => loadUpdateTarget(pregnancyId),
        // 수정 폼은 항상 최신 값으로 채웁니다.
        staleTime: 0,
        gcTime: 0,
        retry: false,
        refetchOnWindowFocus: false,
    });

    const redirectTo = data?.kind === 'redirect' ? data.href : null;
    useEffect(() => {
        if (redirectTo) router.replace(redirectTo);
    }, [redirectTo]);

    if (isPending || data?.kind === 'redirect') {
        return (
            <StatusFrame>
                <Loading />
            </StatusFrame>
        );
    }
    // 불러온 값이 있으면 다시 불러오기에 실패해도 입력 중인 폼을 그대로 둡니다.
    if (!data || data.kind === 'ended') {
        const message = error
            ? error.message || '임신 정보를 불러오지 못했습니다.'
            : '종료된 임신 정보는 수정할 수 없습니다.';
        return (
            <StatusFrame>
                <ErrorComponent message={message} onRetry={() => void refetch()} />
            </StatusFrame>
        );
    }
    // 다시 불러온 경우 폼 상태를 새 값으로 초기화합니다.
    return <UpdateFormBody key={data.pregnancy.id} pregnancy={data.pregnancy} fetuses={data.fetuses} />;
}
