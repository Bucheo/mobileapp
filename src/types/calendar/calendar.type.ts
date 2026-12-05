// 백엔드 app/schema/calender_schema.py 와 맞춘 타입입니다.

export interface CalendarScheduleDTO {
    id: number;
    calender_id: number | null;
    /** 의료진 검진 방문 예약에서 만들어진 일정이면 값이 있습니다. */
    reservation_id?: number | null;
    doctor_name?: string | null;
    doctor_hospital?: string | null;
    created_by_mother?: boolean | null;
    version?: number | null;
    calender_schedule_time: string;
    calender_schedule_title: string;
    calender_schedule_memo: string | null;
    calender_place: string | null;
    calender_push: boolean;
}

export interface CalendarScheduleCreatePayload {
    doctor_id?: number | null;
    calender_schedule_time: string;
    calender_schedule_title: string;
    calender_schedule_memo: string | null;
    calender_place: string | null;
    calender_push: boolean;
}

/** 보낸 필드만 수정됩니다. 시간은 바뀐 경우에만 보내야 합니다(서버가 과거 시각을 거부합니다). */
export type CalendarScheduleUpdatePayload = Partial<Omit<CalendarScheduleCreatePayload, 'doctor_id'>>;

export interface CalendarPrenatalRecordDTO {
    id: number;
    pren_record_title: string;
}

export interface CalendarSymptomRecordDTO {
    id: number;
    symptoms: string[];
}

/** GET /pregnancies/{id}/calenders/day */
export interface CalendarDayDTO {
    date: string;
    schedules: CalendarScheduleDTO[];
    prenatal_records: CalendarPrenatalRecordDTO[];
    symptom_records: CalendarSymptomRecordDTO[];
}

/** GET /pregnancies/{id}/calenders */
export interface CalendarMonthDTO {
    year: number;
    month: number;
    schedules: CalendarScheduleDTO[];
    prenatal_records: (CalendarPrenatalRecordDTO & { date: string })[];
    symptom_records: (CalendarSymptomRecordDTO & { date: string })[];
}

export type CalendarFilter = 'all' | 'schedule' | 'record' | 'symptom';
export type CalendarKind = Exclude<CalendarFilter, 'all'>;
