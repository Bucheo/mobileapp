import type { Href } from 'expo-router';

// 캘린더 날짜 계산. 서버가 한국 시간(KST, 서머타임 없음) 기준이라 UTC+9 로 직접 계산합니다.
const KST_OFFSET_MS = 9 * 3_600_000;
const DAY_MS = 86_400_000;

export const WEEKDAY_LABELS = ['일', '월', '화', '수', '목', '금', '토'] as const;

const pad = (value: number) => String(value).padStart(2, '0');

export const toDateKey = (year: number, month: number, day: number) => `${year}-${pad(month)}-${pad(day)}`;

export function parseDateKey(key: string) {
    const [year, month, day] = key.split('-').map(Number);
    return { year, month, day };
}

/** 한국 시간 기준의 날짜·시각 부품 */
function kstParts(date: Date) {
    const shifted = new Date(date.getTime() + KST_OFFSET_MS);
    return {
        year: shifted.getUTCFullYear(),
        month: shifted.getUTCMonth() + 1,
        day: shifted.getUTCDate(),
        hour: shifted.getUTCHours(),
        minute: shifted.getUTCMinutes(),
    };
}

/** 오늘 날짜(한국 시간) YYYY-MM-DD */
export function getTodayKey(): string {
    const { year, month, day } = kstParts(new Date());
    return toDateKey(year, month, day);
}

/** ISO 일시 → 한국 시간 기준 YYYY-MM-DD */
export function kstDateKey(iso: string): string {
    const { year, month, day } = kstParts(new Date(iso));
    return toDateKey(year, month, day);
}

/** ISO 일시 → 한국 시간 기준 HH:mm */
export function kstTimeValue(iso: string): string {
    const { hour, minute } = kstParts(new Date(iso));
    return `${pad(hour)}:${pad(minute)}`;
}

/** "HH:mm" → "오전 10:00" */
export function formatTimeLabel(value: string): string {
    const [hour, minute] = value.split(':').map(Number);
    const period = hour < 12 ? '오전' : '오후';
    return `${period} ${hour % 12 === 0 ? 12 : hour % 12}:${pad(minute)}`;
}

export const formatIsoTime = (iso: string) => formatTimeLabel(kstTimeValue(iso));

export const toKstIso = (dateKey: string, time: string) => `${dateKey}T${time}:00+09:00`;

export function weekdayOf(dateKey: string): number {
    const { year, month, day } = parseDateKey(dateKey);
    return new Date(Date.UTC(year, month - 1, day)).getUTCDay();
}

/** "11월 24일 (화)" */
export function formatDayTitle(dateKey: string): string {
    const { month, day } = parseDateKey(dateKey);
    return `${month}월 ${day}일 (${WEEKDAY_LABELS[weekdayOf(dateKey)]})`;
}

export function diffDays(fromKey: string, toKey: string): number {
    const from = parseDateKey(fromKey);
    const to = parseDateKey(toKey);
    return Math.round((Date.UTC(to.year, to.month - 1, to.day) - Date.UTC(from.year, from.month - 1, from.day)) / DAY_MS);
}

/** 기준일(asOfDate)의 임신 주수로 특정 날짜의 "임신 24주 3일"을 계산합니다. 임신 전이면 null. */
export function formatGestation(weeks: number, days: number, asOfDate: string, targetKey: string): string | null {
    const total = weeks * 7 + days + diffDays(asOfDate, targetKey);
    if (total < 0) return null;
    return `임신 ${Math.floor(total / 7)}주 ${total % 7}일`;
}

export interface CalendarCell {
    key: string;
    day: number;
    inMonth: boolean;
}

/** 일요일 시작 달력 칸. 앞뒤는 이웃 달 날짜로 채웁니다. */
export function buildMonthCells(year: number, month: number): CalendarCell[] {
    const firstWeekday = new Date(Date.UTC(year, month - 1, 1)).getUTCDay();
    const daysInMonth = new Date(Date.UTC(year, month, 0)).getUTCDate();
    const total = Math.ceil((firstWeekday + daysInMonth) / 7) * 7;

    return Array.from({ length: total }, (_, index) => {
        const date = new Date(Date.UTC(year, month - 1, 1 - firstWeekday + index));
        const cellMonth = date.getUTCMonth() + 1;
        return {
            key: toDateKey(date.getUTCFullYear(), cellMonth, date.getUTCDate()),
            day: date.getUTCDate(),
            inMonth: cellMonth === month,
        };
    });
}

export function shiftMonth(year: number, month: number, delta: number) {
    const date = new Date(Date.UTC(year, month - 1 + delta, 1));
    return { year: date.getUTCFullYear(), month: date.getUTCMonth() + 1 };
}

export interface TimeOption {
    value: string;
    label: string;
}

/** 30분 간격 시간 선택지 */
export const TIME_OPTIONS: TimeOption[] = Array.from({ length: 48 }, (_, index) => {
    const value = `${pad(Math.floor(index / 2))}:${index % 2 === 0 ? '00' : '30'}`;
    return { value, label: formatTimeLabel(value) };
});

/** 일시가 현재 시각 이전인지 (서버도 과거 일정은 거부합니다) */
export const isPastTime = (iso: string) => new Date(iso).getTime() <= Date.now();

const SYMPTOM_LABELS: Record<string, string> = {
    MORNING_SICKNESS: '입덧',
    HEADACHE: '두통',
    ABDOMINAL_PAIN: '복통',
    BACK_PAIN: '허리 통증',
    EDEMA: '부종',
    FATIGUE: '피로감',
    DIZZINESS: '어지러움',
    HEARTBURN: '속쓰림',
    FETAL_MOVEMENT_CHANGE: '태동 변화',
    SLEEP_PROBLEM: '수면 문제',
    ETC: '기타',
};

export const formatSymptoms = (symptoms: string[]) =>
    symptoms.map((symptom) => SYMPTOM_LABELS[symptom] ?? symptom).join(', ') || '증상 기록';

/** YYYY-MM-DD 형식의 실제 있는 날짜인지 확인합니다. */
export function isDateKey(value: string | undefined): value is string {
    if (!value || !/^20\d\d-\d\d-\d\d$/.test(value)) return false;
    const date = new Date(value);
    return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

/** 일정 상세 화면 주소 */
export const calendarDayHref = (pregnancyId: string | number, dateKey: string) =>
    `/pregnancies/${pregnancyId}/calendar/${dateKey}` as Href;
