import type { HospitalVO } from "@/types/facilities/facilities.type";

interface HospitalsResponse {
    success: boolean;
    message: string;
    data: HospitalVO[];
}

async function fetchHospitals(
    path: string,
    signal?: AbortSignal,
): Promise<HospitalVO[]> {
    const backendUrl = process.env.EXPO_PUBLIC_BACKEND_URL?.trim();

    if (!backendUrl) {
        throw new Error("백엔드 주소가 설정되지 않았습니다.");
    }

    const response = await fetch(`${backendUrl.replace(/\/$/, "")}${path}`, {
        signal,
    });

    if (!response.ok) {
        throw new Error(`병원 조회에 실패했습니다. HTTP ${response.status}`);
    }

    // const body: HospitalsResponse = await response.json();
    const text = await response.text();

    console.log("[병원 API 상태]", response.status);
    console.log("[병원 API 응답 형식]", response.headers.get("content-type"));
    console.log("[병원 API 응답 앞부분]", text.slice(0, 300));

    const body: HospitalsResponse = JSON.parse(text);

    if (body.success !== true || !Array.isArray(body.data)) {
        throw new Error("병원 목록 응답 형식을 확인해 주세요.");
    }

    return body.data;
}

export function getHospitals(signal?: AbortSignal) {
    return fetchHospitals("/maps/hospitals", signal);
}

export function getNestepHospitals(signal?: AbortSignal) {
    return fetchHospitals("/maps/nestep-hospitals", signal);
}
