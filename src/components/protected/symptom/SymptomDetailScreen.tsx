import { Ionicons } from '@expo/vector-icons';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { router, useLocalSearchParams } from 'expo-router';
import { Alert, Pressable, StyleSheet, Text } from 'react-native';

import { deleteSymptomRecordApi, getPregnancyGestationApi, getSymptomDetailApi } from '@/api/symptoms/symptom.api';
import {
    formatDotDate, formatGestation, getTodayKey, symptomDetailHref, symptomEditHref, symptomListHref,
} from '@/lib/protected/symptom/symptom';
import { shouldRetry } from '@/lib/query';

import DetailRecordCard from './DetailRecordCard';
import DetailWeekCard from './DetailWeekCard';
import SafetyNotice from './SafetyNotice';
import SymptomScreenFrame, { SymptomStatus } from './SymptomScreenFrame';
import { fonts, palette } from './symptomStyles';

/** 증상 상세 화면: 한 날짜의 기록을 보여 주고, 삭제하면 목록으로 돌아갑니다. */
export default function SymptomDetailScreen() {
    const { pregnancyId, symptomsId } = useLocalSearchParams<{ pregnancyId: string; symptomsId: string }>();
    const queryClient = useQueryClient();

    const query = useQuery({
        queryKey: ['symptom', pregnancyId, 'detail', symptomsId],
        queryFn: ({ signal }) => getSymptomDetailApi(pregnancyId, symptomsId, signal),
        retry: shouldRetry,
    });
    // 임신 주수 표시용. 실패해도 상세 내용은 보여 줍니다.
    const gestationQuery = useQuery({
        queryKey: ['pregnancy-gestation', pregnancyId],
        queryFn: ({ signal }) => getPregnancyGestationApi(pregnancyId, signal),
        retry: shouldRetry,
    });

    const toList = () => router.dismissTo(symptomListHref(pregnancyId));

    const remove = useMutation({
        mutationFn: () => deleteSymptomRecordApi(pregnancyId, symptomsId),
        onSuccess: () => {
            // 삭제한 기록 자신은 다시 조회하지 않고, 나머지 증상 정보만 새로 불러옵니다.
            queryClient.invalidateQueries({
                queryKey: ['symptom', pregnancyId],
                predicate: (item) => item.queryKey[3] !== symptomsId,
            });
            toList();
        },
        onError: (error) => Alert.alert('삭제하지 못했어요', error.message),
    });

    const detail = query.data;
    if (!detail) return <SymptomStatus error={query.error} onRetry={() => query.refetch()} />;

    const confirmDelete = () =>
        Alert.alert(
            '증상 기록 삭제',
            `${formatDotDate(detail.record_date)} 증상 기록을 삭제할까요? 삭제한 기록은 되돌릴 수 없어요.`,
            [
                { text: '취소', style: 'cancel' },
                { text: '삭제', style: 'destructive', onPress: () => remove.mutate() },
            ],
        );

    const home = gestationQuery.data;
    const gestation = home
        ? formatGestation(home.gestational_weeks, home.gestational_days, home.as_of_date, detail.record_date)
        : null;
    const isToday = detail.record_date === getTodayKey();
    // 수정은 지금 보고 있는 날짜의 기록을 고치는 화면으로 이동합니다.
    const edit = () => router.push(symptomEditHref(pregnancyId, detail.id));

    return (
        <SymptomScreenFrame>
            <Pressable accessibilityRole="button" hitSlop={10} onPress={toList} style={styles.back}>
                <Ionicons name="chevron-back" size={13} color={palette.sub} />
                <Text style={styles.backLabel}>증상 기록 목록으로</Text>
            </Pressable>
            <DetailRecordCard
                detail={detail}
                gestation={gestation}
                isToday={isToday}
                deleting={remove.isPending}
                onEdit={edit}
                onDelete={confirmDelete}
            />
            <DetailWeekCard
                detail={detail}
                isToday={isToday}
                onPressRecord={(id) => router.replace(symptomDetailHref(pregnancyId, id))}
                onEdit={edit}
                onList={toList}
            />
            <SafetyNotice />
        </SymptomScreenFrame>
    );
}

const styles = StyleSheet.create({
    back: { flexDirection: 'row', alignItems: 'center', gap: 4 },
    backLabel: { fontFamily: fonts.regular, fontSize: 12, color: palette.sub },
});
