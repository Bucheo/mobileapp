import { Ionicons } from '@expo/vector-icons';
import { useRef, useState } from 'react';
import { StyleSheet, Text, View, type GestureResponderEvent } from 'react-native';

import { INTENSITY_LABELS } from '@/lib/protected/symptom/symptom';

import { fonts, palette } from './symptomStyles';

interface IntensitySliderProps {
    label: string;
    level: number;
    disabled: boolean;
    onChange: (level: number) => void;
    /** 조절하는 동안 화면 스크롤을 멈추기 위한 알림 */
    onDragChange: (dragging: boolean) => void;
}

const LEVELS = [1, 2, 3, 4, 5];
const clamp = (level: number) => Math.min(5, Math.max(1, level));

/** 증상 하나의 강도(1~5). 누르거나 좌우로 끌어 조절합니다. */
export default function IntensitySlider({ label, level, disabled, onChange, onDragChange }: IntensitySliderProps) {
    const [width, setWidth] = useState(0);
    const originX = useRef(0); // 화면에서 슬라이더가 시작하는 x 좌표

    // 터치 위치를 5개 구간 중 하나로 바꿉니다.
    const apply = (pageX: number) => {
        if (width <= 0) return;
        const next = clamp(Math.floor((pageX - originX.current) / (width / 5)) + 1);
        if (next !== level) onChange(next);
    };

    const grant = (event: GestureResponderEvent) => {
        originX.current = event.nativeEvent.pageX - event.nativeEvent.locationX;
        onDragChange(true);
        apply(event.nativeEvent.pageX);
    };

    return (
        <View>
            <View style={styles.header}>
                <View style={styles.tag}>
                    <Ionicons name="checkmark" size={13} color={palette.surface} />
                    <Text style={styles.tagLabel}>{label}</Text>
                </View>
                <Text style={styles.hint}>강도를 좌우로 움직여 조절</Text>
            </View>

            <View
                accessible
                accessibilityRole="adjustable"
                accessibilityLabel={`${label} 강도`}
                accessibilityValue={{ text: `${level} ${INTENSITY_LABELS[level - 1]}` }}
                accessibilityActions={[{ name: 'increment' }, { name: 'decrement' }]}
                onAccessibilityAction={(event) => {
                    if (!disabled) onChange(clamp(level + (event.nativeEvent.actionName === 'increment' ? 1 : -1)));
                }}
                onLayout={(event) => setWidth(event.nativeEvent.layout.width)}
                onStartShouldSetResponder={() => !disabled}
                onMoveShouldSetResponder={() => !disabled}
                onResponderTerminationRequest={() => false}
                onResponderGrant={grant}
                onResponderMove={(event) => apply(event.nativeEvent.pageX)}
                onResponderRelease={() => onDragChange(false)}
                onResponderTerminate={() => onDragChange(false)}
            >
                {/* 자식은 터치를 받지 않아야 좌표가 슬라이더 기준이 됩니다. */}
                <View pointerEvents="none">
                    <View style={styles.row}>
                        {LEVELS.map((item) => (
                            <View key={item} style={styles.bubbleColumn}>
                                {item === level && (
                                    <View style={styles.bubbleWrap}>
                                        <Text numberOfLines={1} style={styles.bubble}>
                                            {item} · {INTENSITY_LABELS[item - 1]}
                                        </Text>
                                        <View style={styles.bubbleTail} />
                                    </View>
                                )}
                            </View>
                        ))}
                    </View>
                    <View style={styles.trackRow}>
                        <View style={styles.track}>
                            <View style={[styles.trackFill, { width: `${((level - 1) / 4) * 100}%` }]} />
                        </View>
                        {LEVELS.map((item) => (
                            <View key={item} style={styles.column}>
                                <View style={[styles.dot, item <= level && styles.dotOn, item === level && styles.thumb]} />
                            </View>
                        ))}
                    </View>
                    <View style={styles.row}>
                        {LEVELS.map((item) => (
                            <View key={item} style={styles.column}>
                                <Text style={[styles.number, item === level && styles.activeText]}>{item}</Text>
                                <Text style={[styles.name, item === level && styles.activeText]}>
                                    {INTENSITY_LABELS[item - 1]}
                                </Text>
                            </View>
                        ))}
                    </View>
                </View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
    tag: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 3,
        height: 26,
        paddingHorizontal: 10,
        borderRadius: 13,
        backgroundColor: palette.mint,
    },
    tagLabel: { fontFamily: fonts.bold, fontSize: 12, color: palette.surface },
    hint: { fontFamily: fonts.regular, fontSize: 10.5, color: palette.faint },
    row: { flexDirection: 'row' },
    column: { flex: 1, alignItems: 'center' },
    bubbleColumn: { flex: 1, height: 38 },
    bubbleWrap: { position: 'absolute', top: 4, left: -20, right: -20, alignItems: 'center' },
    bubble: {
        overflow: 'hidden',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 14,
        backgroundColor: palette.navy,
        fontFamily: fonts.bold,
        fontSize: 11.5,
        color: palette.surface,
    },
    bubbleTail: {
        borderLeftWidth: 5,
        borderRightWidth: 5,
        borderTopWidth: 5,
        borderLeftColor: 'transparent',
        borderRightColor: 'transparent',
        borderTopColor: palette.navy,
    },
    trackRow: { flexDirection: 'row', alignItems: 'center', height: 34 },
    // 점은 5칸의 가운데(10% ~ 90%)에 놓입니다.
    track: { position: 'absolute', left: '10%', right: '10%', height: 6, borderRadius: 3, backgroundColor: palette.track },
    trackFill: { height: 6, borderRadius: 3, backgroundColor: palette.mint },
    dot: { width: 13, height: 13, borderRadius: 7, backgroundColor: palette.dotOff },
    dotOn: { backgroundColor: palette.mint },
    thumb: {
        width: 28,
        height: 28,
        borderRadius: 14,
        borderWidth: 4,
        borderColor: palette.mint,
        backgroundColor: palette.surface,
    },
    number: { fontFamily: fonts.bold, fontSize: 12.5, color: palette.body },
    name: { fontFamily: fonts.regular, fontSize: 10.5, color: palette.sub },
    activeText: { fontFamily: fonts.bold, color: palette.mintDeep },
});
