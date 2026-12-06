import { apiRequest } from '@/api/client';
import type {
    CalendarDayDTO,
    CalendarMonthDTO,
    CalendarScheduleCreatePayload,
    CalendarScheduleDTO,
    CalendarScheduleUpdatePayload,
} from '@/types/calendar/calendar.type';

const base = (pregnancyId: number | string) => `/pregnancies/${encodeURIComponent(String(pregnancyId))}/calenders`;

/** 월별 조회: 일정 목록 + 진료 기록/증상 일지가 있는 날짜 */
export const getCalendarMonthApi = (pregnancyId: number | string, year: number, month: number, signal?: AbortSignal) =>
    apiRequest<CalendarMonthDTO>(base(pregnancyId), { query: { year, month }, signal });

/** 날짜별 상세 (date: YYYY-MM-DD, 한국 시간 기준) */
export const getCalendarDayApi = (pregnancyId: number | string, date: string, signal?: AbortSignal) =>
    apiRequest<CalendarDayDTO>(`${base(pregnancyId)}/day`, { query: { date }, signal });

export const createCalendarScheduleApi = (pregnancyId: number | string, payload: CalendarScheduleCreatePayload) =>
    apiRequest<CalendarScheduleDTO>(`${base(pregnancyId)}/schedules`, { method: 'POST', body: payload });

export const updateCalendarScheduleApi = (
    pregnancyId: number | string,
    scheduleId: number,
    payload: CalendarScheduleUpdatePayload,
) => apiRequest<CalendarScheduleDTO>(`${base(pregnancyId)}/schedules/${scheduleId}`, { method: 'PATCH', body: payload });

export const deleteCalendarScheduleApi = (pregnancyId: number | string, scheduleId: number) =>
    apiRequest<null>(`${base(pregnancyId)}/schedules/${scheduleId}`, { method: 'DELETE' });

/** 의료진 검진 방문 일정을 취소합니다. */
export const cancelCalendarVisitApi = (
    pregnancyId: number | string,
    reservationId: number,
    expectedVersion: number | null | undefined,
) =>
    apiRequest<null>(`${base(pregnancyId)}/visits/${reservationId}/cancel`, {
        method: 'POST',
        body: { expected_version: expectedVersion },
    });
