import { StyleSheet, Text, View } from 'react-native';

import { DEFAULT_INTENSITY, getSymptomLabel } from '@/lib/protected/symptom/symptom';
import type { SymptomType } from '@/types/symptom/symptom.type';

import IntensitySlider from './IntensitySlider';
import StepCard from './StepCard';
import { fonts, palette } from './symptomStyles';

interface IntensityStepProps {
    symptoms: SymptomType[];
    intensities: Partial<Record<SymptomType, number>>;
    disabled: boolean;
    onChange: (symptom: SymptomType, level: number) => void;
    onDragChange: (dragging: boolean) => void;
}

/** STEP 3: 선택한 증상마다 강도 조절 */
export default function IntensityStep({ symptoms, intensities, disabled, onChange, onDragChange }: IntensityStepProps) {
    return (
        <StepCard step={3} title="증상 강도" description="선택한 증상마다 불편한 정도를 조절해 주세요">
            {symptoms.length === 0 ? (
                <Text style={styles.placeholder}>증상을 선택해주세요!</Text>
            ) : (
                symptoms.map((symptom, index) => (
                    <View key={symptom} style={index > 0 && styles.divided}>
                        <IntensitySlider
                            label={getSymptomLabel(symptom)}
                            level={intensities[symptom] ?? DEFAULT_INTENSITY}
                            disabled={disabled}
                            onChange={(level) => onChange(symptom, level)}
                            onDragChange={onDragChange}
                        />
                    </View>
                ))
            )}
        </StepCard>
    );
}

const styles = StyleSheet.create({
    divided: { marginTop: 14, paddingTop: 14, borderTopWidth: 1, borderTopColor: palette.border },
    placeholder: {
        overflow: 'hidden',
        paddingVertical: 22,
        borderRadius: 12,
        backgroundColor: palette.box,
        textAlign: 'center',
        fontFamily: fonts.medium,
        fontSize: 12.5,
        color: palette.sub,
    },
});
