import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { CONDITION_OPTIONS } from '@/lib/protected/symptom/symptom';
import type { SymptomCondition } from '@/types/symptom/symptom.type';

import ConditionIcon from './ConditionIcon';
import StepCard from './StepCard';
import { fonts, palette } from './symptomStyles';

interface ConditionStepProps {
    value: SymptomCondition | null;
    disabled: boolean;
    onChange: (value: SymptomCondition) => void;
}

/** STEP 1: 오늘 컨디션 하나 선택 */
export default function ConditionStep({ value, disabled, onChange }: ConditionStepProps) {
    return (
        <StepCard step={1} title="오늘 컨디션은 어떠신가요?" description="오늘 가장 가까운 상태를 선택해 주세요.">
            <View style={styles.row}>
                {CONDITION_OPTIONS.map((option) => {
                    const selected = option.value === value;
                    return (
                        <Pressable
                            key={option.value}
                            accessibilityRole="radio"
                            accessibilityState={{ checked: selected, disabled }}
                            disabled={disabled}
                            onPress={() => onChange(option.value)}
                            className="active:opacity-70"
                            style={[styles.option, selected && styles.selected]}
                        >
                            <ConditionIcon condition={option.value} size={30} />
                            <Text numberOfLines={1} style={[styles.label, selected && styles.selectedLabel]}>
                                {option.label}
                            </Text>
                            {selected && (
                                <View style={styles.check}>
                                    <Ionicons name="checkmark" size={11} color={palette.surface} />
                                </View>
                            )}
                        </Pressable>
                    );
                })}
            </View>
        </StepCard>
    );
}

const styles = StyleSheet.create({
    row: { flexDirection: 'row', gap: 4, marginHorizontal: -8 },
    option: {
        flex: 1,
        height: 88,
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        borderRadius: 14,
        borderWidth: 1,
        borderColor: palette.border,
    },
    selected: { borderWidth: 2, borderColor: palette.mint, backgroundColor: palette.mintSoft },
    label: { fontFamily: fonts.regular, fontSize: 11, color: palette.body },
    selectedLabel: { fontFamily: fonts.bold, color: palette.mintDeep },
    check: {
        position: 'absolute',
        top: 3,
        right: 3,
        width: 16,
        height: 16,
        borderRadius: 8,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: palette.mint,
    },
});
