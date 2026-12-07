import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { formatMonthDay, getConditionOption, joinSymptomLabels } from '@/lib/protected/symptom/symptom';
import type { SymptomRecordResponseDTO } from '@/types/symptom/symptom.type';

import ConditionIcon from './ConditionIcon';
import { common, fonts, palette } from './symptomStyles';

interface RecentRecordsProps {
    records: SymptomRecordResponseDTO[];
    onPressAll: () => void;
    onPressRecord: (id: number) => void;
}

/** "최근 증상 기록"과 전체보기 */
export default function RecentRecords({ records, onPressAll, onPressRecord }: RecentRecordsProps) {
    return (
        <View style={common.card}>
            <View style={styles.heading}>
                <Text style={common.sectionTitle}>최근 증상 기록</Text>
                <Pressable accessibilityRole="button" hitSlop={10} onPress={onPressAll} style={styles.all}>
                    <Text style={styles.allLabel}>전체보기</Text>
                    <Ionicons name="chevron-forward" size={13} color={palette.mintDeep} />
                </Pressable>
            </View>
            {records.length === 0 ? (
                <Text style={[common.caption, styles.empty]}>최근 증상 기록이 없어요.</Text>
            ) : (
                records.map((record) => (
                    <Pressable
                        key={record.id}
                        accessibilityRole="button"
                        onPress={() => onPressRecord(record.id)}
                        className="active:opacity-70"
                        style={styles.row}
                    >
                        <Text style={styles.date}>{formatMonthDay(record.record_date)}</Text>
                        <ConditionIcon condition={record.condition} size={18} />
                        <Text style={styles.condition}>{getConditionOption(record.condition).label}</Text>
                        <Text numberOfLines={1} style={styles.symptoms}>
                            {joinSymptomLabels(record.symptoms.map((item) => item.type))}
                        </Text>
                        <View style={styles.dot} />
                    </Pressable>
                ))
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    heading: { marginBottom: 4, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
    all: { flexDirection: 'row', alignItems: 'center', gap: 2 },
    allLabel: { fontFamily: fonts.bold, fontSize: 12, color: palette.mintDeep },
    empty: { marginTop: 8 },
    row: {
        marginTop: 8,
        height: 54,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        paddingHorizontal: 14,
        borderRadius: 14,
        borderWidth: 1,
        borderColor: palette.border,
    },
    date: { minWidth: 62, fontFamily: fonts.bold, fontSize: 12.5, color: palette.navy },
    condition: { fontFamily: fonts.bold, fontSize: 12, color: palette.navy },
    symptoms: { flex: 1, marginLeft: 8, fontFamily: fonts.regular, fontSize: 12, color: palette.sub },
    dot: { width: 7, height: 7, borderRadius: 4, backgroundColor: palette.track },
});
