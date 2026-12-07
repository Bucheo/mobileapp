import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { router, useLocalSearchParams } from 'expo-router';
import { Alert } from 'react-native';

import { getSymptomDetailApi, updateSymptomRecordApi } from '@/api/symptoms/symptom.api';
import { formatDayTitle, symptomDetailHref } from '@/lib/protected/symptom/symptom';
import { shouldRetry } from '@/lib/query';

import SymptomRecordForm from './SymptomRecordForm';
import { SymptomStatus } from './SymptomScreenFrame';

/** 증상 기록 수정 화면: 선택한 날짜의 기록을 불러와 같은 입력 폼으로 고칩니다. */
export default function SymptomEditScreen() {
    const { pregnancyId, symptomsId } = useLocalSearchParams<{ pregnancyId: string; symptomsId: string }>();
    const queryClient = useQueryClient();

    const query = useQuery({
        queryKey: ['symptom', pregnancyId, 'edit', symptomsId],
        queryFn: ({ signal }) => getSymptomDetailApi(pregnancyId, symptomsId, signal),
        gcTime: 0, // 들어올 때마다 저장된 최신 기록으로 폼을 채웁니다.
        retry: shouldRetry,
    });

    // 저장: 서버에 수정한 뒤 목록·요약·상세를 새로 불러오고 상세 화면으로 돌아갑니다.
    const save = useMutation({
        mutationFn: (dto: Parameters<typeof updateSymptomRecordApi>[2]) =>
            updateSymptomRecordApi(pregnancyId, symptomsId, dto),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['symptom', pregnancyId] });
            Alert.alert('저장 완료', '증상 기록을 수정했어요.');
            router.dismissTo(symptomDetailHref(pregnancyId, Number(symptomsId)));
        },
    });

    const detail = query.data;
    if (!detail) return <SymptomStatus error={query.error} onRetry={() => query.refetch()} />;

    return (
        <SymptomRecordForm
            initial={detail}
            writable={detail.writable}
            saving={save.isPending}
            errorMessage={save.error?.message ?? null}
            title="증상 기록 수정"
            caption={`${formatDayTitle(detail.record_date)}의 컨디션과 증상을 수정해 주세요.`}
            summaryTitle="수정할 기록 요약"
            saveLabel="증상 기록 수정 저장"
            onSubmit={(dto) => save.mutate(dto)}
        />
    );
}
