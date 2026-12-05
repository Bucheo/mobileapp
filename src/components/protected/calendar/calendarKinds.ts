import type { CalendarKind } from '@/types/calendar/calendar.type';

/** 캘린더의 세 가지 기록 종류별 라벨과 색 */
export const CALENDAR_KINDS: Record<CalendarKind, { label: string; color: string; soft: string }> = {
    schedule: { label: '일정', color: '#7C5CE6', soft: '#F4F0FF' },
    record: { label: '진료기록', color: '#3F8CEB', soft: '#EEF5FF' },
    symptom: { label: '증상일지', color: '#F08A3C', soft: '#FFF4EA' },
};

export const FILTER_ACTIVE_BG = '#1E2A47';
