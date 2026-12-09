import { File } from 'expo-file-system';

import { apiRequest } from '@/api/client';
import type { CareContext, CareHospital, DoctorSearchItem, MyDashboard, ProfileEditPayload } from '@/types/user/user.type';

export const getMyDashboardApi = (signal?: AbortSignal) =>
    apiRequest<MyDashboard>('/users/me/dashboard', { signal });

export const getCareContextApi = (signal?: AbortSignal) =>
    apiRequest<CareContext>('/pregnancies/care-context', { signal });

/** 닉네임과 휴대폰 번호(숫자만)를 수정합니다. */
export const updateProfileApi = (payload: ProfileEditPayload) =>
    apiRequest<null>('/users/me/dashboard/profile', { method: 'PATCH', body: payload });

/**
 * 프로필 사진을 올리고 표시용 주소를 돌려받습니다.
 * Expo 의 fetch 는 { uri, name, type } 객체를 지원하지 않으므로 expo-file-system 의 File 로 보냅니다.
 */
export const uploadProfileImageApi = (uri: string) => {
    const form = new FormData();
    form.append('file', new File(uri) as unknown as Blob);
    return apiRequest<{ user_profile_image_url: string }>('/users/me/dashboard/profile-image', {
        method: 'PUT',
        body: form,
        timeoutMs: 30_000,
    });
};

export type GuardianAction = 'accept' | 'reject' | 'remove';

/** 보호자 요청을 수락·거절하거나 연결된 보호자를 제거합니다. */
export const decideGuardianApi = (id: number, action: GuardianAction) =>
    apiRequest<null>(`/users/me/dashboard/guardians/${id}`, { method: 'PATCH', body: { action } });

export const searchCareHospitalsApi = (query: string, signal?: AbortSignal) =>
    apiRequest<CareHospital[]>('/pregnancies/care-hospitals', { query: { query }, signal });

/** 병원(hospital_id)에 소속된 승인된 의료진 목록 */
export const getHospitalDoctorsApi = (hospitalId: number, signal?: AbortSignal) =>
    apiRequest<DoctorSearchItem[]>('/pregnancies/doctors', { query: { hospital_id: hospitalId }, signal });

/** 진행 중인 임신에 의료진 연결을 요청합니다. */
export const requestCareApi = (pregnancyId: number, doctorId: number) =>
    apiRequest<{ id: number; status: string }>(`/pregnancies/${pregnancyId}/care-requests`, {
        method: 'POST',
        body: { doctor_id: doctorId },
    });

/** 산모의 초대 코드로 보호자 연결을 요청합니다. */
export const requestGuardianApi = (code: string) =>
    apiRequest<null>('/users/me/dashboard/guardians', { method: 'POST', body: { code } });
