import { apiRequest } from '@/api/client';

/** 백엔드 app/schema/pregnancy_symptom_schema.py 와 맞춘 타입입니다. */
export type SymptomCondition = 'VERY_GOOD' | 'GOOD' | 'NORMAL' | 'BAD' | 'VERY_BAD';

export interface SymptomItem {
    type: string;
    intensity: number | null;
}

export interface SymptomListItem {
    id: number;
    record_date: string;
    condition: SymptomCondition;
    symptoms: SymptomItem[];
    memo: string | null;
    average_intensity: number | null;
}

export interface SymptomList {
    items: SymptomListItem[];
    total_count: number;
    offset: number;
    limit: number;
    has_more: boolean;
}

export interface SymptomSummary {
    year: number;
    month: number;
    recorded_days: number;
    average_condition: SymptomCondition | null;
    average_intensity: number | null;
    top_symptoms: { type: string; count: number }[];
    condition_distribution: Record<SymptomCondition, number>;
}

export interface SymptomDetail {
    id: number;
    record_date: string;
    recorded_at: string;
    condition: SymptomCondition;
    symptoms: SymptomItem[];
    memo: string | null;
    writable: boolean;
    week: { date: string; record_id: number | null; condition: SymptomCondition | null }[];
    week_top_symptom: { type: string; count: number } | null;
}

export const symptomKey = 'pregnancy-symptoms';
const path = (pregnancyId: string) => `/pregnancies/${encodeURIComponent(pregnancyId)}/symptoms`;

export const getSymptomList = (pregnancyId: string, offset: number, limit: number, signal?: AbortSignal) =>
    apiRequest<SymptomList>(path(pregnancyId), { query: { offset, limit }, signal });

export const getSymptomSummary = (pregnancyId: string, signal?: AbortSignal) =>
    apiRequest<SymptomSummary>(`${path(pregnancyId)}/summary`, { signal });

export const getSymptomDetail = (pregnancyId: string, recordId: string, signal?: AbortSignal) =>
    apiRequest<SymptomDetail>(`${path(pregnancyId)}/${encodeURIComponent(recordId)}`, { signal });
