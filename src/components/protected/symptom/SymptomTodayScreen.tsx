import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Alert, StyleSheet, Text, View } from 'react-native';

import { getSymptomTodayApi, saveSymptomTodayApi } from '@/api/symptoms/symptom.api';
import { DEFAULT_INTENSITY, symptomDetailHref, symptomListHref } from '@/lib/protected/symptom/symptom';
import { shouldRetry } from '@/lib/query';
import type { SymptomCondition, SymptomTodayResponseDTO, SymptomType } from '@/types/symptom/symptom.type';

import ConditionStep from './ConditionStep';
import IntensityStep from './IntensityStep';
import MemoStep from './MemoStep';
import RecentRecords from './RecentRecords';
import SymptomScreenFrame, { SymptomStatus } from './SymptomScreenFrame';
import SymptomStep from './SymptomStep';
import { common, fonts, palette } from './symptomStyles';
import TodaySummaryCard from './TodaySummaryCard';

/** 오늘의 증상 기록 화면: 오늘 기록과 최근 기록을 불러온 뒤 작성 폼을 보여 줍니다. */
export default function SymptomTodayScreen() {
    const { pregnancyId } = useLocalSearchParams<{ pregnancyId: string }>();
    const query = useQuery({
        queryKey: ['symptom', pregnancyId, 'today'],
        queryFn: ({ signal }) => getSymptomTodayApi(pregnancyId, signal),
        gcTime: 0, // 화면에 들어올 때마다 저장된 최신 기록으로 폼을 채웁니다.
        retry: shouldRetry,
    });

    if (!query.data) return <SymptomStatus error={query.error} onRetry={() => query.refetch()} />;
    return <TodayForm pregnancyId={pregnancyId} data={query.data} />;
}

/** 작성 폼. 오늘 저장한 기록이 있으면 그 값으로 시작합니다. */
function TodayForm({ pregnancyId, data }: { pregnancyId: string; data: SymptomTodayResponseDTO }) {
    const queryClient = useQueryClient();
    const record = data.record;
    const [condition, setCondition] = useState<SymptomCondition | null>(record?.condition ?? null);
    const [symptoms, setSymptoms] = useState<SymptomType[]>(record?.symptoms.map((item) => item.type) ?? []);
    const [intensities, setIntensities] = useState<Partial<Record<SymptomType, number>>>(() =>
        Object.fromEntries((record?.symptoms ?? []).map((item) => [item.type, item.intensity ?? DEFAULT_INTENSITY])),
    );
    const [memo, setMemo] = useState(record?.memo ?? '');
    const [dragging, setDragging] = useState(false);

    // 저장: 서버에 기록한 뒤 목록·요약을 새로 불러오고 목록 화면으로 이동합니다.
    const save = useMutation({
        mutationFn: (value: SymptomCondition) =>
            saveSymptomTodayApi(pregnancyId, { condition: value, symptoms, intensities, memo: memo.trim() || null }),
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ['symptom', pregnancyId],
                predicate: (item) => item.queryKey[2] !== 'today',
            });
            Alert.alert('저장 완료', '오늘의 증상 기록을 저장했어요.');
            router.dismissTo(symptomListHref(pregnancyId));
        },
    });

    // 증상을 켜면 기본 강도(3)를 넣고, 끄면 강도도 함께 지웁니다.
    const toggle = (symptom: SymptomType) => {
        const on = symptoms.includes(symptom);
        setSymptoms(on ? symptoms.filter((item) => item !== symptom) : [...symptoms, symptom]);
        const next = { ...intensities };
        if (on) delete next[symptom];
        else next[symptom] = DEFAULT_INTENSITY;
        setIntensities(next);
    };

    const disabled = !data.writable || save.isPending;

    return (
        <SymptomScreenFrame scrollEnabled={!dragging}>
            <View>
                <Text accessibilityRole="header" style={styles.title}>증상일지</Text>
                <Text style={common.caption}>오늘의 컨디션과 증상을 기록해 주세요.</Text>
            </View>
            <ConditionStep value={condition} disabled={disabled} onChange={setCondition} />
            <SymptomStep selected={symptoms} disabled={disabled} onToggle={toggle} />
            <IntensityStep
                symptoms={symptoms}
                intensities={intensities}
                disabled={disabled}
                onChange={(symptom, level) => setIntensities((current) => ({ ...current, [symptom]: level }))}
                onDragChange={setDragging}
            />
            <MemoStep value={memo} disabled={disabled} onChange={setMemo} />
            <TodaySummaryCard
                condition={condition}
                symptoms={symptoms}
                intensities={intensities}
                canSave={data.writable && condition !== null}
                saving={save.isPending}
                message={data.writable ? save.error?.message ?? null : '종료된 임신의 증상 기록은 수정할 수 없어요.'}
                onSave={() => condition && save.mutate(condition)}
            />
            <RecentRecords
                records={data.recent_records}
                onPressAll={() => router.dismissTo(symptomListHref(pregnancyId))}
                onPressRecord={(id) => router.push(symptomDetailHref(pregnancyId, id))}
            />
        </SymptomScreenFrame>
    );
}

const styles = StyleSheet.create({
    title: { fontFamily: fonts.bold, fontSize: 21, color: palette.navy },
});
