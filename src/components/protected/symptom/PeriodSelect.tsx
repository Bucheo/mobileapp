import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { PERIOD_OPTIONS } from '@/lib/protected/symptom/symptom';

import { common, fonts, palette } from './symptomStyles';

/** "최근 30일" 조회 기간 선택. 누르면 아래에서 선택지가 열립니다. */
export default function PeriodSelect({ value, onChange }: { value: string; onChange: (value: string) => void }) {
    const [open, setOpen] = useState(false);
    const insets = useSafeAreaInsets();
    const current = PERIOD_OPTIONS.find((option) => option.value === value);

    return (
        <>
            <Pressable
                accessibilityRole="button"
                accessibilityLabel={`조회 기간 ${current?.label}`}
                onPress={() => setOpen(true)}
                style={({ pressed }) => [styles.trigger, pressed && common.pressed]}
            >
                <Text style={styles.triggerLabel}>{current?.label}</Text>
                <Ionicons name="chevron-down" size={13} color={palette.sub} />
            </Pressable>
            <Modal visible={open} transparent animationType="fade" onRequestClose={() => setOpen(false)}>
                <Pressable accessibilityLabel="닫기" style={styles.scrim} onPress={() => setOpen(false)} />
                <View style={[styles.sheetBackground, { paddingBottom: insets.bottom + 12 }]}>
                    {PERIOD_OPTIONS.map((option) => {
                        const selected = option.value === value;
                        return (
                            <Pressable
                                key={option.value}
                                accessibilityRole="button"
                                accessibilityState={{ selected }}
                                onPress={() => {
                                    onChange(option.value);
                                    setOpen(false);
                                }}
                                style={styles.option}
                            >
                                <Text style={[styles.optionLabel, selected && styles.optionSelected]}>{option.label}</Text>
                                {selected && <Ionicons name="checkmark" size={18} color={palette.mintDeep} />}
                            </Pressable>
                        );
                    })}
                </View>
            </Modal>
        </>
    );
}

const styles = StyleSheet.create({
    trigger: {
        height: 36,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        paddingHorizontal: 13,
        borderRadius: 10,
        borderWidth: 1,
        borderColor: palette.border,
        backgroundColor: palette.surface,
    },
    triggerLabel: { fontFamily: fonts.bold, fontSize: 12.5, color: palette.navy },
    scrim: { flex: 1, backgroundColor: palette.scrim },
    sheetBackground: { backgroundColor: palette.surface, paddingHorizontal: 20, paddingTop: 8 },
    option: { height: 52, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
    optionLabel: { fontFamily: fonts.regular, fontSize: 15, color: palette.body },
    optionSelected: { fontFamily: fonts.bold, color: palette.mintDeep },
});
