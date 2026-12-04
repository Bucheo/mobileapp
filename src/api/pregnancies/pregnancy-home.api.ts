import { apiRequest } from '@/api/client';
import type { PregnancyHomeDTO } from '@/types/pregnancy/pregnancy-home.type';

/** 홈 화면에 필요한 임신 요약(주차, 예정일, 기록 수, 다가오는 일정)을 조회합니다. */
export const getPregnancyHomeApi = (pregnancyId: number | string, signal?: AbortSignal) =>
    apiRequest<PregnancyHomeDTO>(`/pregnancies/${encodeURIComponent(String(pregnancyId))}/home`, { signal });
