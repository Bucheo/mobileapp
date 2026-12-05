import { Pressable, Text, View } from 'react-native';

import { colors } from '@/styles/tokens';
import { buildMonthCells, WEEKDAY_LABELS } from '@/lib/calendar/date';
import type { CalendarFilter, CalendarKind } from '@/types/calendar/calendar.type';

import { CALENDAR_KINDS } from './calendarKinds';

interface CalendarGridProps {
    year: number;
    month: number;
    selectedKey: string;
    todayKey: string;
    filter: CalendarFilter;
    /** 날짜(YYYY-MM-DD) → 그날 기록이 있는 종류 */
    kindsByDate: Map<string, Set<CalendarKind>>;
    onSelect: (dateKey: string) => void;
}

const KIND_ORDER: CalendarKind[] = ['schedule', 'record', 'symptom'];

const weekdayColor = (index: number) => (index === 0 ? 'text-[#E2453D]' : index === 6 ? 'text-[#4F7BE8]' : 'text-body');

/** 일요일 시작 월간 달력. 날짜마다 기록 종류를 색 점으로 보여 줍니다. */
export default function CalendarGrid({ year, month, selectedKey, todayKey, filter, kindsByDate, onSelect }: CalendarGridProps) {
    const cells = buildMonthCells(year, month);
    const rows = Array.from({ length: cells.length / 7 }, (_, row) => cells.slice(row * 7, row * 7 + 7));

    return (
        <View>
            <View className="flex-row border-b border-line-strong pb-[8px]">
                {WEEKDAY_LABELS.map((label, index) => (
                    <Text key={label} className={`flex-1 text-center font-pretendard-bold text-[12px] ${weekdayColor(index)}`}>
                        {label}
                    </Text>
                ))}
            </View>
            {rows.map((row) => (
                <View key={row[0].key} className="flex-row border-b border-line-strong">
                    {row.map((cell, column) => {
                        const kinds = KIND_ORDER.filter(
                            (kind) => (filter === 'all' || filter === kind) && kindsByDate.get(cell.key)?.has(kind),
                        );
                        const selected = cell.key === selectedKey;
                        const today = cell.key === todayKey;

                        return (
                            <Pressable
                                key={cell.key}
                                accessibilityRole="button"
                                accessibilityState={{ selected }}
                                accessibilityLabel={`${cell.key.slice(5, 7).replace(/^0/, '')}월 ${cell.day}일${
                                    kinds.length ? `, ${kinds.map((kind) => CALENDAR_KINDS[kind].label).join(', ')}` : ''
                                }`}
                                onPress={() => onSelect(cell.key)}
                                className="h-[56px] flex-1 items-center justify-center p-[2px]"
                            >
                                <View
                                    className="h-full w-full items-center justify-center gap-[3px]"
                                    // 선택이 바뀔 때 className 의 조건부 값이 둥근 모서리를 잃는 경우가 있어 모양은 style 로 고정합니다.
                                    style={{
                                        borderRadius: 10,
                                        borderWidth: 1,
                                        borderColor: selected ? colors.brand : 'transparent',
                                        backgroundColor: selected ? colors.surface : kinds.length > 0 ? colors['mint-soft'] : 'transparent',
                                    }}
                                >
                                    <View
                                        // 선택이 바뀔 때 className 이 갱신되며 모양이 깨지는 경우가 있어 크기·모서리·배경을 모두 style 로 고정합니다.
                                        style={{
                                            width: 26,
                                            height: 26,
                                            borderRadius: 13,
                                            overflow: 'hidden',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            backgroundColor: selected ? colors.brand : 'transparent',
                                        }}
                                    >
                                        <Text
                                            className={`font-pretendard-bold text-[13px] ${
                                                selected
                                                    ? 'text-white'
                                                    : !cell.inMonth
                                                      ? 'text-disabled'
                                                      : today
                                                        ? 'text-brand-deep'
                                                        : weekdayColor(column)
                                            }`}
                                        >
                                            {cell.day}
                                        </Text>
                                    </View>
                                    <View className="h-[5px] flex-row gap-[3px]">
                                        {kinds.map((kind) => (
                                            <View
                                                key={kind}
                                                className="h-[5px] w-[5px] rounded-full"
                                                style={{ backgroundColor: CALENDAR_KINDS[kind].color, opacity: cell.inMonth ? 1 : 0.4 }}
                                            />
                                        ))}
                                    </View>
                                </View>
                            </Pressable>
                        );
                    })}
                </View>
            ))}
        </View>
    );
}
