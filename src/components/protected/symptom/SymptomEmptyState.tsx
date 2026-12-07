import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';

import SymptomButton from './SymptomButton';
import { common, fonts, palette } from './symptomStyles';

/** 증상 기록이 하나도 없을 때의 빈 화면 카드 */
export default function SymptomEmptyState({ onRecord }: { onRecord?: () => void }) {
    return (
        <View style={[common.card, styles.card]}>
            <View style={styles.circle}>
                <Ionicons name="document-text-outline" size={36} color={palette.mintDeep} />
                <View style={styles.plus}>
                    <Ionicons name="add" size={14} color={palette.surface} />
                </View>
            </View>
            <Text style={styles.title}>아직 기록된 증상이 없어요</Text>
            {/* onRecord 가 없으면 볼 수만 있는 화면입니다. */}
            {onRecord ? (
                <>
                    <Text style={styles.body}>{'오늘 몸 상태는 어떠세요?\n첫 증상을 기록하면 날짜별로 모아서 보여드릴게요.'}</Text>
                    <View style={styles.button}>
                        <SymptomButton label="＋ 첫 증상 기록하기" onPress={onRecord} />
                    </View>
                </>
            ) : null}
        </View>
    );
}

const styles = StyleSheet.create({
    card: { alignItems: 'center', paddingVertical: 36 },
    circle: {
        width: 88,
        height: 88,
        borderRadius: 44,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: palette.mintSoft,
    },
    plus: {
        position: 'absolute',
        right: 17,
        bottom: 16,
        width: 20,
        height: 20,
        borderRadius: 10,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: palette.mint,
    },
    title: { marginTop: 18, fontFamily: fonts.bold, fontSize: 16, color: palette.navy },
    body: {
        marginTop: 6,
        textAlign: 'center',
        fontFamily: fonts.regular,
        fontSize: 12.5,
        lineHeight: 19,
        color: palette.sub,
    },
    button: { marginTop: 18, minWidth: 216 },
});
