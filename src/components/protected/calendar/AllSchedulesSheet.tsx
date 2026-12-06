import { Ionicons } from '@expo/vector-icons';
import { Modal, Pressable, ScrollView, Text, View } from 'react-native';

import { formatDayTitle, formatIsoTime } from '@/lib/calendar/date';
import { colors, layout } from '@/styles/tokens';
import type { CalendarScheduleDTO } from '@/types/calendar/calendar.type';

import { CALENDAR_KINDS } from './calendarKinds';

interface AllSchedulesSheetProps {
    dateKey: string;
    gestation: string | null;
    schedules: CalendarScheduleDTO[];
    onSelect: (schedule: CalendarScheduleDTO) => void;
    onClose: () => void;
}

/** 선택한 날짜의 일정을 모두 보여 주는 모달 */
export default function AllSchedulesSheet({ dateKey, gestation, schedules, onSelect, onClose }: AllSchedulesSheetProps) {
    const { color, soft } = CALENDAR_KINDS.schedule;

    return (
        <Modal visible transparent animationType="fade" onRequestClose={onClose}>
            <View className="flex-1 items-center justify-center bg-scrim px-[16px] py-[40px]">
                <View className="max-h-full w-full rounded-[24px] bg-surface" style={{ maxWidth: layout.maxWidth - 32 }}>
                    <ScrollView contentContainerStyle={{ padding: 20 }} showsVerticalScrollIndicator={false}>
                        <View className="flex-row items-center justify-between border-b border-line-strong pb-[14px]">
                            <Text accessibilityRole="header" className="font-pretendard-extrabold text-[20px] text-ink">
                                전체 일정
                            </Text>
                            <Pressable accessibilityRole="button" accessibilityLabel="닫기" hitSlop={10} onPress={onClose}>
                                <Ionicons name="close" size={24} color={colors.body} />
                            </Pressable>
                        </View>
                        <Text className="mt-[16px] font-pretendard-extrabold text-[19px] text-ink">{formatDayTitle(dateKey)}</Text>
                        <Text className="mt-[4px] font-pretendard text-[13px] text-muted">
                            {gestation ? `${gestation} · ` : ''}일정 {schedules.length}개
                        </Text>
                        <View className="mt-[8px]">
                            {schedules.map((schedule) => (
                                <Pressable
                                    key={schedule.id}
                                    accessibilityRole="button"
                                    onPress={() => onSelect(schedule)}
                                    className="mt-[8px] flex-row items-center rounded-[12px] border px-[14px] py-[11px] active:opacity-70"
                                    style={{ borderColor: color, backgroundColor: soft }}
                                >
                                    <View className="flex-1">
                                        <Text numberOfLines={1} className="font-pretendard-bold text-[14px] text-ink">
                                            {schedule.calender_schedule_title}
                                        </Text>
                                        <Text numberOfLines={1} className="mt-[3px] font-pretendard text-[12px] text-body">
                                            {[schedule.calender_place, formatIsoTime(schedule.calender_schedule_time)]
                                                .filter(Boolean)
                                                .join(' · ')}
                                        </Text>
                                    </View>
                                    <Ionicons name="chevron-forward" size={14} color={colors.muted} />
                                </Pressable>
                            ))}
                        </View>
                    </ScrollView>
                </View>
            </View>
        </Modal>
    );
}
