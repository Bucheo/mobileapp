import { StyleSheet, Text, View } from 'react-native';

import { getConditionOption, getSymptomLabel } from '@/lib/protected/symptom/symptom';
import type { SymptomCondition, SymptomType } from '@/types/symptom/symptom.type';

import ConditionIcon from './ConditionIcon';
import IntensityBar from './IntensityBar';
import SymptomButton from './SymptomButton';
import { common, fonts, palette } from './symptomStyles';

interface TodaySummaryCardProps {
    condition: SymptomCondition | null;
    symptoms: SymptomType[];
    intensities: Partial<Record<SymptomType, number>>;
    canSave: boolean;
    saving: boolean;
    message: string | null;
    /** 카드 제목과 저장 버튼 문구. 없으면 "오늘" 기준 기본 문구를 씁니다. */
    title?: string;
    saveLabel?: string;
    onSave: () => void;
}

/** 저장 전 "오늘의 기록 요약"과 저장 버튼 */
export default function TodaySummaryCard({
    condition, symptoms, intensities, canSave, saving, message, title = '오늘의 기록 요약',
    saveLabel = '오늘의 증상 기록 저장', onSave,
}: TodaySummaryCardProps) {
    const values = symptoms.flatMap((symptom) => intensities[symptom] ?? []);
    // 선택한 증상 강도의 평균 (백엔드 목록의 평균 강도와 같은 방식)
    const average = values.length
        ? Math.round((values.reduce((sum, value) => sum + value, 0) / values.length) * 10) / 10
        : null;

    return (
        <View style={common.card}>
            <Text style={common.sectionTitle}>{title}</Text>
            <Text style={common.caption}>저장 전 입력한 내용을 확인해 주세요.</Text>
            <View style={styles.yellow}>
                <Text style={common.caption}>선택한 컨디션</Text>
                <View style={styles.condition}>
                    {condition ? (
                        <>
                            <ConditionIcon condition={condition} size={22} />
                            <Text style={styles.conditionLabel}>{getConditionOption(condition).label}</Text>
                        </>
                    ) : (
                        <Text style={styles.empty}>선택 전</Text>
                    )}
                </View>
                <Text style={[common.caption, styles.gap]}>선택한 증상</Text>
                <View style={styles.tags}>
                    {symptoms.length === 0 ? (
                        <Text style={styles.empty}>선택 전</Text>
                    ) : (
                        symptoms.map((symptom) => <Text key={symptom} style={styles.tag}>{getSymptomLabel(symptom)}</Text>)
                    )}
                </View>
                <Text style={[common.caption, styles.gap]}>증상 강도</Text>
                <View style={styles.intensityRow}>
                    <IntensityBar value={average ?? 0} segmentWidth={34} emptyColor={palette.yellowTrack} />
                    <Text style={styles.intensityValue}>{average ?? '-'} / 5</Text>
                </View>
            </View>
            {message ? <Text accessibilityRole="alert" style={styles.message}>{message}</Text> : null}
            <View style={styles.button}>
                <SymptomButton
                    label={saving ? '저장하고 있어요' : saveLabel}
                    disabled={!canSave || saving}
                    onPress={onSave}
                />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    yellow: { marginTop: 12, padding: 16, borderRadius: 16, backgroundColor: palette.yellow },
    condition: { marginTop: 4, minHeight: 26, flexDirection: 'row', alignItems: 'center', gap: 6 },
    conditionLabel: { fontFamily: fonts.bold, fontSize: 16, color: palette.navy },
    empty: { fontFamily: fonts.regular, fontSize: 13, color: palette.sub },
    gap: { marginTop: 14 },
    tags: { marginTop: 6, flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
    tag: {
        overflow: 'hidden',
        paddingHorizontal: 15,
        paddingVertical: 6,
        borderRadius: 15,
        backgroundColor: palette.surface,
        fontFamily: fonts.bold,
        fontSize: 12,
        color: palette.mintDeep,
    },
    intensityRow: { marginTop: 8, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
    intensityValue: { fontFamily: fonts.bold, fontSize: 17, color: palette.navy },
    message: { marginTop: 10, textAlign: 'center', fontFamily: fonts.bold, fontSize: 12, color: palette.danger },
    button: { marginTop: 18 },
});
