import { Pressable, Text, View } from 'react-native';

import { formatDayTitle, kstDateKey } from '@/lib/calendar/date';
import type { CalendarScheduleDTO } from '@/types/calendar/calendar.type';

import { CALENDAR_KINDS } from './calendarKinds';

const MONTH_SCHEDULE_LIMIT = 3;

interface MonthSchedulesProps {
    schedules: CalendarScheduleDTO[];
    selectedKey: string;
    onSelectDate: (dateKey: string) => void;
}

/** 이번 달 주요 일정. 누르면 그 날짜의 일정 상세로 갑니다. */
export default function MonthSchedules({ schedules, selectedKey, onSelectDate }: MonthSchedulesProps) {
    const upcoming = schedules.slice(0, MONTH_SCHEDULE_LIMIT);

    return (
        <View className="rounded-[18px] border border-line-strong bg-surface px-[20px] py-[20px]">
            <Text className="font-pretendard-bold text-[15px] text-ink">이번 달 주요 일정</Text>
            {upcoming.length === 0 ? (
                <Text className="mt-[8px] font-pretendard text-[13px] text-muted">이번 달 등록된 일정이 없어요.</Text>
            ) : (
                <View className="mt-[6px]">
                    {upcoming.map((schedule) => {
                        const scheduleDate = kstDateKey(schedule.calender_schedule_time);
                        const active = scheduleDate === selectedKey;
                        const textClass = `text-[13px] ${active ? 'font-pretendard-bold text-ink' : 'font-pretendard text-body'}`;
                        return (
                            <Pressable
                                key={schedule.id}
                                accessibilityRole="button"
                                onPress={() => onSelectDate(scheduleDate)}
                                className="flex-row items-center gap-[8px] py-[8px] active:opacity-70"
                            >
                                <View
                                    className="h-[6px] w-[6px] rounded-full"
                                    style={{ backgroundColor: CALENDAR_KINDS.schedule.color }}
                                />
                                <Text className={textClass}>{formatDayTitle(scheduleDate)}</Text>
                                <Text numberOfLines={1} className={`ml-auto flex-1 text-right ${textClass}`}>
                                    {schedule.calender_schedule_title}
                                </Text>
                            </Pressable>
                        );
                    })}
                </View>
            )}
        </View>
    );
}
