import type { ReactNode } from 'react';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { DEFAULT_INTENSITY } from '@/lib/protected/symptom/symptom';
import type { SymptomCondition, SymptomRecordResponseDTO, SymptomTodaySaveDTO, SymptomType } from '@/types/symptom/symptom.type';

import ConditionStep from './ConditionStep';
import IntensityStep from './IntensityStep';
import MemoStep from './MemoStep';
import SymptomScreenFrame from './SymptomScreenFrame';
import SymptomStep from './SymptomStep';
import { common, fonts, palette } from './symptomStyles';
import TodaySummaryCard from './TodaySummaryCard';

interface SymptomRecordFormProps {
    /** 처음에 채울 기록. 없으면 빈 폼으로 시작합니다. */
    initial: Pick<SymptomRecordResponseDTO, 'condition' | 'symptoms' | 'memo'> | null;
    writable: boolean;
    saving: boolean;
    /** 저장 실패 메시지 */
    errorMessage: string | null;
    title: string;
    caption: string;
    /** 요약 카드의 제목과 저장 버튼 문구 (기본은 "오늘" 기준) */
    summaryTitle?: string;
    saveLabel?: string;
    onSubmit: (dto: SymptomTodaySaveDTO) => void;
    /** 폼 아래에 붙이는 영역 (예: 최근 증상 기록) */
    children?: ReactNode;
}

/**
 * 증상 기록 입력 폼: STEP 1 컨디션 → STEP 2 증상 → STEP 3 강도 → STEP 4 메모 → 요약·저장.
 * 오늘 기록 작성 화면과 날짜별 수정 화면이 함께 씁니다.
 */
export default function SymptomRecordForm({
    initial, writable, saving, errorMessage, title, caption, summaryTitle, saveLabel, onSubmit, children,
}: SymptomRecordFormProps) {
    const [condition, setCondition] = useState<SymptomCondition | null>(initial?.condition ?? null);
    const [symptoms, setSymptoms] = useState<SymptomType[]>(initial?.symptoms.map((item) => item.type) ?? []);
    const [intensities, setIntensities] = useState<Partial<Record<SymptomType, number>>>(() =>
        Object.fromEntries((initial?.symptoms ?? []).map((item) => [item.type, item.intensity ?? DEFAULT_INTENSITY])),
    );
    const [memo, setMemo] = useState(initial?.memo ?? '');
    const [dragging, setDragging] = useState(false);

    // 증상을 켜면 기본 강도(3)를 넣고, 끄면 강도도 함께 지웁니다.
    const toggle = (symptom: SymptomType) => {
        const on = symptoms.includes(symptom);
        setSymptoms(on ? symptoms.filter((item) => item !== symptom) : [...symptoms, symptom]);
        const next = { ...intensities };
        if (on) delete next[symptom];
        else next[symptom] = DEFAULT_INTENSITY;
        setIntensities(next);
    };

    const disabled = !writable || saving;

    return (
        <SymptomScreenFrame scrollEnabled={!dragging}>
            <View>
                <Text accessibilityRole="header" style={styles.title}>{title}</Text>
                <Text style={common.caption}>{caption}</Text>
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
                canSave={writable && condition !== null}
                saving={saving}
                message={writable ? errorMessage : '종료된 임신의 증상 기록은 수정할 수 없어요.'}
                title={summaryTitle}
                saveLabel={saveLabel}
                onSave={() => condition && onSubmit({ condition, symptoms, intensities, memo: memo.trim() || null })}
            />
            {children}
        </SymptomScreenFrame>
    );
}

const styles = StyleSheet.create({
    title: { fontFamily: fonts.bold, fontSize: 21, color: palette.navy },
});
