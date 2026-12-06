import type { FetusVO } from './pregnancy.type';

export interface PregnancyHomeSchedule {
    id: number;
    source: 'calendar' | 'reservation';
    title: string;
    scheduled_at: string;
    place: string | null;
    gestational_weeks: number;
}

/** GET /pregnancies/{id}/home */
export interface PregnancyHomeDTO {
    pregnancy_id: number;
    /** owner: 본인, guardian: 승인된 보호자(읽기 전용) */
    viewer_role: 'owner' | 'guardian';
    pregnancy_status: string;
    as_of_date: string;
    gestational_weeks: number;
    gestational_days: number;
    due_date: string;
    fetuses: FetusVO[];
    counts: {
        symptom_records: number;
        prenatal_records: number;
        photos: number | null;
        month_schedules: number;
    };
    upcoming_schedules: PregnancyHomeSchedule[];
}
