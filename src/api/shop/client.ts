import { authFetch } from "@/lib/authFetch";
import type { ApiResponseDTO } from "@/types/common/common.type";

// 베이비샵 API 공통 요청: 로그인 토큰은 authFetch 가 붙이고, 응답({ success, message, data })에서 data 만 돌려줍니다.
export const apiFetch = async <T>(path: string, init?: RequestInit): Promise<T> => {
    const hasBody = init?.body !== undefined && init.body !== null;
    const response = await authFetch(path, {
        ...init,
        headers: { ...(hasBody ? { "Content-Type": "application/json" } : {}), ...init?.headers },
    });
    const body = await response.json().catch(() => null);
    if (!response.ok || body?.success === false) {
        // 서버가 보낸 오류 문구(detail)가 문자열이면 그대로 보여 줍니다.
        const message = typeof body?.detail === "string" ? body.detail : body?.message;
        throw new Error(message ?? `요청 실패 (${response.status})`);
    }
    return (body as ApiResponseDTO<T>).data as T;
};

// { a: 1, b: undefined } → "?a=1" (값이 없는 항목은 뺍니다)
export const toQuery = (params: Record<string, string | number | undefined>) => {
    const query = new URLSearchParams();
    Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== "") query.append(key, String(value));
    });
    const text = query.toString();
    return text ? `?${text}` : "";
};
