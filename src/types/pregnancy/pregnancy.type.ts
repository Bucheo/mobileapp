// 백엔드 fetus_schema.py, pregnancy_schema.py 와 맞춘 타입입니다. (웹 프론트와 동일)
export type FetusGender = 'MALE' | 'FEMALE' | 'UNKNOWN';

export interface FetusCreateRequestDTO {
    fetus_name: string;
    fetus_gender: FetusGender;
}

export interface PregnancyCreateRequestDTO {
    pregnancy_previous_birth: number;
    pregnancy_gestational_weeks: number | null;
    pregnancy_gestational_days: number | null;
    // 임신 주수 기준일 (ISO 문자열)
    pregnancy_gestational_reference: string;
    pregnancy_due_date: string | null;
    pregnancy_premature_birth: number;
    pregnancy_miscarriage: number;
    fetuses: FetusCreateRequestDTO[];
}

export interface FetusVO {
    id: number;
    fetus_name: string;
    fetus_gender: FetusGender;
    pregnancy_id: number;
}

export interface PregnancyVO {
    id: number;
    pregnancy_previous_birth: number;
    pregnancy_gestational_weeks: number | null;
    pregnancy_gestational_days: number | null;
    pregnancy_created_at: string;
    pregnancy_weeks_updated_at: string | null;
    pregnancy_gestational_reference: string;
    pregnancy_due_date: string | null;
    pregnancy_status: string;
    pregnancy_ended_on: string | null;
    pregnancy_premature_birth: number;
    pregnancy_miscarriage: number;
    user_id: number;
}

export interface PregnancyCreateResponseDTO {
    pregnancy: PregnancyVO;
    fetuses: FetusVO[];
}
