import { apiRequest } from '@/api/client';

export interface PrenatalRecordSummary {
    id: number;
    title: string;
    visit_date: string;
    doctor_name: string;
    hospital_name: string;
}

export interface PrenatalRecordDetail extends PrenatalRecordSummary {
    department: string;
    notes: string | null;
    test_results: string | null;
    measurements: { key: string; label: string; value: string | number; unit: string }[];
    next_visit: { title: string; scheduled_at: string } | null;
}

export const prenatalRecordKey = 'maternal-prenatal-records';
const path = (id: string) => `/prenatal-records/pregnancies/${encodeURIComponent(id)}`;

export const getPrenatalRecords = (pregnancyId: string, page: number, signal?: AbortSignal) =>
    apiRequest<{ items: PrenatalRecordSummary[]; has_more: boolean }>(path(pregnancyId), { query: { page, size: 5 }, signal });

export const getPrenatalRecord = (pregnancyId: string, recordId: string, signal?: AbortSignal) =>
    apiRequest<PrenatalRecordDetail>(`${path(pregnancyId)}/${encodeURIComponent(recordId)}`, { signal });
