import type { ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { common, fonts, palette } from './symptomStyles';

interface StepCardProps {
    step: number;
    title: string;
    description?: string;
    children: ReactNode;
}

/** "STEP N" 제목이 붙은 작성 단계 카드 */
export default function StepCard({ step, title, description, children }: StepCardProps) {
    return (
        <View style={common.card}>
            <View style={styles.heading}>
                <Text style={styles.badge}>STEP {step}</Text>
                <Text accessibilityRole="header" style={styles.title}>{title}</Text>
            </View>
            {description ? <Text style={[common.caption, styles.description]}>{description}</Text> : null}
            <View style={styles.content}>{children}</View>
        </View>
    );
}

const styles = StyleSheet.create({
    heading: { flexDirection: 'row', alignItems: 'center', gap: 6 },
    badge: {
        overflow: 'hidden',
        paddingHorizontal: 8,
        paddingVertical: 3,
        borderRadius: 11,
        backgroundColor: palette.mintSoft,
        fontFamily: fonts.bold,
        fontSize: 10,
        color: palette.mintDeep,
    },
    title: { flexShrink: 1, fontFamily: fonts.bold, fontSize: 16, color: palette.navy },
    description: { marginTop: 8 },
    content: { marginTop: 12 },
});
