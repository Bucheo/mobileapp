import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import {
    CONDITION_DESCRIPTIONS, CONDITION_OPTIONS, DETAIL_INTENSITY_LABELS, MEMO_MAX_LENGTH,
    formatDayTitle, formatTimeLabel, getConditionOption, getConditionStep, getSymptomLabel,
} from '@/lib/protected/symptom/symptom';
import type { SymptomDetailResponseDTO } from '@/types/symptom/symptom.type';

import ConditionIcon from './ConditionIcon';
import IntensityBar from './IntensityBar';
import { common, fonts, palette } from './symptomStyles';

interface DetailRecordCardProps {
    detail: SymptomDetailResponseDTO;
    gestation: string | null;
    isToday: boolean;
    deleting: boolean;
    onEdit: () => void;
    onDelete: () => void;
}

/** 상세 위쪽 카드: 날짜, 수정·삭제, 컨디션, 기록한 증상, 메모 */
export default function DetailRecordCard({
    detail, gestation, isToday, deleting, onEdit, onDelete,
}: DetailRecordCardProps) {
    const description = CONDITION_DESCRIPTIONS[detail.condition];

    return (
        <View style={common.card}>
            <View style={styles.topRow}>
                {gestation ? <Text style={styles.badge}>{gestation}</Text> : null}
                <View style={styles.actions}>
                    {/* 수정은 선택한 날짜의 기록을 고치는 화면으로 이동합니다. */}
                    {detail.writable ? (
                        <Pressable accessibilityRole="button" hitSlop={8} onPress={onEdit} style={[styles.action, styles.edit]}>
                            <Text style={[styles.actionLabel, styles.editLabel]}>수정하기</Text>
                        </Pressable>
                    ) : null}
                    {detail.writable ? (
                        <Pressable
                            accessibilityRole="button"
                            hitSlop={8}
                            disabled={deleting}
                            onPress={onDelete}
                            style={styles.action}
                        >
                            <Text style={styles.actionLabel}>삭제</Text>
                        </Pressable>
                    ) : null}
                </View>
            </View>
            <Text accessibilityRole="header" style={styles.title}>{formatDayTitle(detail.record_date)} 증상 기록</Text>
            <Text style={common.caption}>{formatTimeLabel(detail.recorded_at)} 기록</Text>
            <View style={styles.line} />

            {/* 컨디션 */}
            <View style={styles.heading}>
                <Text style={common.sectionTitle}>{isToday ? '오늘의 컨디션' : '이날의 컨디션'}</Text>
                <Text style={styles.count}>5단계 중 {getConditionStep(detail.condition)}단계</Text>
            </View>
            <View style={styles.yellow}>
                <View style={styles.selected}>
                    <ConditionIcon condition={detail.condition} size={50} />
                    <View style={styles.selectedText}>
                        <Text style={styles.conditionName}>{getConditionOption(detail.condition).label}</Text>
                        {description ? <Text style={common.caption}>{description}</Text> : null}
                    </View>
                </View>
                <View style={styles.scale}>
                    {CONDITION_OPTIONS.map((option) => (
                        <View key={option.value} style={styles.scaleItem}>
                            <ConditionIcon condition={option.value} size={22} />
                            <Text style={[styles.scaleLabel, option.value === detail.condition && styles.scaleActive]}>
                                {option.label}
                            </Text>
                        </View>
                    ))}
                </View>
            </View>

            {/* 기록한 증상 */}
            <View style={styles.heading}>
                <Text style={common.sectionTitle}>기록한 증상</Text>
                <Text style={styles.count}>{detail.symptoms.length}개</Text>
            </View>
            {detail.symptoms.length === 0 ? (
                <View style={styles.box}>
                    <Text style={common.caption}>이 날은 선택한 증상이 없어요.</Text>
                </View>
            ) : (
                detail.symptoms.map((symptom) => (
                    <View key={symptom.type} style={styles.box}>
                        <View style={styles.tag}>
                            <Ionicons name="checkmark" size={13} color={palette.surface} />
                            <Text style={styles.tagLabel}>{getSymptomLabel(symptom.type)}</Text>
                        </View>
                        <View style={styles.intensityRow}>
                            <Text style={styles.intensityTitle}>강도</Text>
                            <IntensityBar value={symptom.intensity ?? 0} />
                            <Text style={styles.intensityValue}>
                                {symptom.intensity === null
                                    ? '-'
                                    : `${symptom.intensity} / 5 · ${DETAIL_INTENSITY_LABELS[symptom.intensity - 1]}`}
                            </Text>
                        </View>
                    </View>
                ))
            )}

            {/* 메모 */}
            {detail.memo ? (
                <>
                    <View style={styles.heading}>
                        <Text style={common.sectionTitle}>메모</Text>
                    </View>
                    <View style={styles.box}>
                        <Text style={styles.memo}>{detail.memo}</Text>
                        <Text style={styles.memoCount}>{detail.memo.length} / {MEMO_MAX_LENGTH}</Text>
                    </View>
                </>
            ) : null}
        </View>
    );
}

const styles = StyleSheet.create({
    topRow: { minHeight: 32, flexDirection: 'row', alignItems: 'center' },
    badge: {
        overflow: 'hidden',
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 6,
        backgroundColor: palette.mintSoft,
        fontFamily: fonts.bold,
        fontSize: 11,
        color: palette.mintDeep,
    },
    actions: { marginLeft: 'auto', flexDirection: 'row', gap: 6 },
    action: {
        height: 31,
        justifyContent: 'center',
        paddingHorizontal: 13,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: palette.border,
    },
    edit: { borderColor: palette.mint },
    actionLabel: { fontFamily: fonts.medium, fontSize: 11.5, color: palette.body },
    editLabel: { fontFamily: fonts.bold, color: palette.mintDeep },
    title: { marginTop: 6, fontFamily: fonts.bold, fontSize: 19, lineHeight: 28, color: palette.navy },
    line: { height: 1, marginTop: 14, backgroundColor: palette.border },
    heading: { marginTop: 22, marginBottom: 10, flexDirection: 'row', alignItems: 'baseline', gap: 10 },
    count: { fontFamily: fonts.regular, fontSize: 11.5, color: palette.faint },
    yellow: { padding: 16, borderRadius: 18, backgroundColor: palette.yellow },
    selected: { flexDirection: 'row', alignItems: 'center', gap: 14 },
    selectedText: { flex: 1 },
    conditionName: { fontFamily: fonts.bold, fontSize: 19, color: palette.navy },
    scale: { flexDirection: 'row', marginTop: 14, paddingTop: 12, borderTopWidth: 1, borderTopColor: palette.yellowTrack },
    scaleItem: { flex: 1, alignItems: 'center', gap: 4 },
    scaleLabel: { fontFamily: fonts.regular, fontSize: 10, color: palette.faint },
    scaleActive: { fontFamily: fonts.bold, color: palette.mintDeep },
    box: {
        marginBottom: 8,
        padding: 16,
        gap: 10,
        borderRadius: 14,
        borderWidth: 1,
        borderColor: palette.border,
        backgroundColor: palette.box,
    },
    tag: {
        alignSelf: 'flex-start',
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
        height: 28,
        paddingHorizontal: 12,
        borderRadius: 14,
        backgroundColor: palette.mint,
    },
    tagLabel: { fontFamily: fonts.bold, fontSize: 12, color: palette.surface },
    intensityRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
    intensityTitle: { fontFamily: fonts.regular, fontSize: 11.5, color: palette.faint },
    intensityValue: { fontFamily: fonts.bold, fontSize: 12, color: palette.navy },
    memo: { fontFamily: fonts.regular, fontSize: 13, lineHeight: 22, color: palette.body },
    memoCount: { alignSelf: 'flex-end', fontFamily: fonts.regular, fontSize: 11.5, color: palette.faint },
});
