import { View } from 'react-native';

import { SYMPTOM_OPTIONS } from '@/lib/protected/symptom/symptom';
import type { SymptomType } from '@/types/symptom/symptom.type';

import StepCard from './StepCard';
import SymptomChip from './SymptomChip';
import { common } from './symptomStyles';

interface SymptomStepProps {
    selected: SymptomType[];
    disabled: boolean;
    onToggle: (symptom: SymptomType) => void;
}

/** STEP 2: 증상 복수 선택 */
export default function SymptomStep({ selected, disabled, onToggle }: SymptomStepProps) {
    return (
        <StepCard step={2} title="어떤 증상이 있었나요?" description="복수 선택할 수 있어요.">
            <View style={common.chipWrap}>
                {SYMPTOM_OPTIONS.map((option) => (
                    <SymptomChip
                        key={option.value}
                        label={option.label}
                        selected={selected.includes(option.value)}
                        disabled={disabled}
                        onPress={() => onToggle(option.value)}
                    />
                ))}
            </View>
        </StepCard>
    );
}
