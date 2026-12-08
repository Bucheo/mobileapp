import { StyleSheet, Text, TextInput, View } from 'react-native';

import { MEMO_MAX_LENGTH } from '@/lib/protected/symptom/symptom';

import StepCard from './StepCard';
import { fonts, palette } from './symptomStyles';

interface MemoStepProps {
    value: string;
    disabled: boolean;
    onChange: (value: string) => void;
}

/** STEP 4: 추가 메모 (최대 300자) */
export default function MemoStep({ value, disabled, onChange }: MemoStepProps) {
    return (
        <StepCard step={4} title="추가 메모">
            <View style={styles.box}>
                <TextInput
                    accessibilityLabel="추가 메모"
                    multiline
                    editable={!disabled}
                    maxLength={MEMO_MAX_LENGTH}
                    value={value}
                    onChangeText={onChange}
                    placeholder={'오늘 느낀 증상이나 특별한 상황을\n자유롭게 남겨주세요.'}
                    placeholderTextColor={palette.faint}
                    textAlignVertical="top"
                    style={styles.input}
                />
                <Text style={styles.count}>{value.length} / {MEMO_MAX_LENGTH}</Text>
            </View>
        </StepCard>
    );
}

const styles = StyleSheet.create({
    box: { padding: 14, borderRadius: 14, borderWidth: 1, borderColor: palette.border, backgroundColor: palette.box },
    input: { minHeight: 72, padding: 0, fontFamily: fonts.regular, fontSize: 13, lineHeight: 20, color: palette.body },
    count: { alignSelf: 'flex-end', fontFamily: fonts.regular, fontSize: 11.5, color: palette.faint },
});
