import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';

import { fonts, palette } from './symptomStyles';

/** 우려되는 증상은 의료진에게 문의하라는 안내 */
export default function SafetyNotice() {
    return (
        <View style={styles.box}>
            <Ionicons name="alert-circle" size={18} color={palette.danger} />
            <Text style={styles.text}>
                출혈, 심한 복통, 태동 감소 등 우려되는 증상이 있을 경우 기록만 하지 말고 의료진에게 바로 문의하세요.
            </Text>
        </View>
    );
}

const styles = StyleSheet.create({
    box: { flexDirection: 'row', gap: 10, padding: 16, borderRadius: 16, backgroundColor: palette.dangerSoft },
    text: { flex: 1, fontFamily: fonts.bold, fontSize: 12, lineHeight: 20, color: palette.danger },
});
