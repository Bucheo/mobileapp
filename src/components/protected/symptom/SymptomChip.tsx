import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text } from 'react-native';

import { common, fonts, palette } from './symptomStyles';

interface SymptomChipProps {
    label: string;
    selected: boolean;
    disabled?: boolean;
    onPress: () => void;
}

/** 증상 선택 버튼. 선택하면 민트색 배경과 체크 표시가 붙습니다. */
export default function SymptomChip({ label, selected, disabled = false, onPress }: SymptomChipProps) {
    return (
        <Pressable
            accessibilityRole="button"
            accessibilityState={{ selected, disabled }}
            disabled={disabled}
            onPress={onPress}
            style={({ pressed }) => [styles.chip, selected && styles.selected, pressed && common.pressed]}
        >
            {selected && <Ionicons name="checkmark" size={14} color={palette.surface} />}
            <Text style={[styles.label, selected && styles.selectedLabel]}>{label}</Text>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    chip: {
        height: 37,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
        paddingHorizontal: 15,
        borderRadius: 19,
        borderWidth: 1,
        borderColor: palette.border,
        backgroundColor: palette.surface,
    },
    selected: { borderColor: palette.mint, backgroundColor: palette.mint },
    label: { fontFamily: fonts.medium, fontSize: 12.5, color: palette.body },
    selectedLabel: { fontFamily: fonts.bold, color: palette.surface },
});
