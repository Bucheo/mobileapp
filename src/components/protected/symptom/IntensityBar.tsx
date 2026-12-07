import { StyleSheet, View } from 'react-native';

import { palette } from './symptomStyles';

interface IntensityBarProps {
    /** 강도 (0~5). 소수는 반올림해 채웁니다. */
    value: number;
    segmentWidth?: number;
    emptyColor?: string;
}

/** 강도를 5칸 막대로 보여 줍니다. */
export default function IntensityBar({ value, segmentWidth = 18, emptyColor = palette.track }: IntensityBarProps) {
    const filled = Math.floor(value + 0.5);
    return (
        <View style={styles.row} importantForAccessibility="no-hide-descendants" accessibilityElementsHidden>
            {[0, 1, 2, 3, 4].map((index) => (
                <View
                    key={index}
                    style={[
                        styles.segment,
                        { width: segmentWidth, backgroundColor: index < filled ? palette.mint : emptyColor },
                    ]}
                />
            ))}
        </View>
    );
}

const styles = StyleSheet.create({
    row: { flexDirection: 'row', gap: 4 },
    segment: { height: 6, borderRadius: 3 },
});
