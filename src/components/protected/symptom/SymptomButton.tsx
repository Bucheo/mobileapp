import { Pressable, StyleSheet, Text } from 'react-native';

import { fonts, palette } from './symptomStyles';

interface SymptomButtonProps {
    label: string;
    onPress: () => void;
    variant?: 'primary' | 'outline';
    disabled?: boolean;
}

/** 증상일지의 큰 버튼 (저장·기록하기·목록으로) */
export default function SymptomButton({ label, onPress, variant = 'primary', disabled = false }: SymptomButtonProps) {
    const outline = variant === 'outline';
    return (
        <Pressable
            accessibilityRole="button"
            accessibilityState={{ disabled }}
            disabled={disabled}
            onPress={onPress}
            // NativeWind 환경에서는 Pressable 의 함수형 style 이 무시되므로, 눌림 효과는 className 으로 줍니다.
            className="active:opacity-70"
            style={[styles.button, outline && styles.outline, disabled && styles.disabled]}
        >
            <Text style={[styles.label, outline && styles.outlineLabel, disabled && styles.disabledLabel]}>
                {label}
            </Text>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    button: {
        height: 52,
        alignSelf: 'stretch',
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 24,
        borderRadius: 26,
        backgroundColor: palette.mint,
    },
    outline: { backgroundColor: palette.surface, borderWidth: 1, borderColor: palette.mint },
    disabled: { backgroundColor: palette.track, borderColor: palette.track },
    label: { fontFamily: fonts.bold, fontSize: 15, color: palette.surface },
    outlineLabel: { color: palette.mintDeep },
    disabledLabel: { color: palette.sub },
});
