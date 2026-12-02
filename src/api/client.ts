import Constants from 'expo-constants';
import * as Device from 'expo-device';

import type { ApiResponse } from '@/types/common/api.type';

const TIMEOUT_MS = 10_000;
const LOCAL_ORIGIN = /^(https?:\/\/)(localhost|127\.0\.0\.1)(?=[:/]|$)/;
const IPV4 = /^\d{1,3}(\.\d{1,3}){3}$/;

/**
 * 개발 중 휴대폰·에뮬레이터에서 localhost 는 PC 가 아니라 기기 자신입니다.
 * 개발 서버(Metro)에 접속한 PC 주소로 바꿔 같은 PC 의 백엔드를 호출합니다.
 */
function resolveBaseUrl(): string | undefined {
    const configured = process.env.EXPO_PUBLIC_BACKEND_URL?.replace(/\/+$/, '');
    if (!configured || !__DEV__ || process.env.EXPO_OS === 'web') return configured;
    if (!LOCAL_ORIGIN.test(configured)) return configured;

    const devHost = Constants.expoConfig?.hostUri?.split(':')[0];
    if (devHost && IPV4.test(devHost) && devHost !== '127.0.0.1') {
        return configured.replace(LOCAL_ORIGIN, (_, protocol: string) => `${protocol}${devHost}`);
    }
    // Android 에뮬레이터에서 PC 를 가리키는 주소
    if (process.env.EXPO_OS === 'android' && !Device.isDevice) {
        return configured.replace(LOCAL_ORIGIN, (_, protocol: string) => `${protocol}10.0.2.2`);
    }
    return configured;
}

const BASE_URL = resolveBaseUrl();

export class ApiError extends Error {
    constructor(
        message: string,
        /** HTTP 상태 코드. 서버에 연결하지 못했으면 없습니다. */
        readonly status?: number,
    ) {
        super(message);
        this.name = 'ApiError';
    }
}

type QueryParams = Record<string, string | number | undefined>;

interface RequestOptions {
    method?: 'GET' | 'POST' | 'PUT' | 'DELETE';
    query?: QueryParams;
    body?: unknown;
    signal?: AbortSignal;
}

function buildQuery(query: QueryParams = {}): string {
    const pairs = Object.entries(query).flatMap(([key, value]) =>
        value === undefined || value === '' ? [] : [`${key}=${encodeURIComponent(value)}`],
    );
    return pairs.length ? `?${pairs.join('&')}` : '';
}

/** FastAPI 오류의 detail 은 문자열이거나 입력 검증 오류 목록입니다. */
function errorMessage(payload: unknown): string | undefined {
    if (typeof payload !== 'object' || payload === null) return undefined;
    const { detail, message } = payload as { detail?: unknown; message?: unknown };
    if (typeof detail === 'string') return detail;
    return typeof message === 'string' ? message : undefined;
}

/** 백엔드 공통 응답 `{ success, message, data }` 에서 data 를 돌려줍니다. 실패하면 ApiError 를 던집니다. */
export async function apiRequest<T>(path: string, options: RequestOptions = {}): Promise<T> {
    const { method = 'GET', query, body, signal } = options;
    if (!BASE_URL) throw new ApiError('서버 주소(EXPO_PUBLIC_BACKEND_URL)가 설정되지 않았어요.');

    const controller = new AbortController();
    const abort = () => controller.abort();
    const timer = setTimeout(abort, TIMEOUT_MS);
    if (signal?.aborted) abort();
    signal?.addEventListener('abort', abort);

    try {
        const response = await fetch(`${BASE_URL}${path}${buildQuery(query)}`, {
            method,
            // 백엔드 인증과 비로그인 조회수 구분이 쿠키를 사용합니다.
            credentials: 'include',
            headers: body === undefined ? undefined : { 'Content-Type': 'application/json' },
            body: body === undefined ? undefined : JSON.stringify(body),
            signal: controller.signal,
        });
        const payload: unknown = await response.json().catch(() => null);

        if (!response.ok) {
            throw new ApiError(errorMessage(payload) ?? '요청을 처리하지 못했어요.', response.status);
        }
        const result = payload as ApiResponse<T> | null;
        if (!result?.success) {
            throw new ApiError(result?.message ?? '서버 응답을 읽지 못했어요.', response.status);
        }
        return result.data as T;
    } catch (error) {
        // 화면을 벗어나 취소한 요청은 그대로 전달합니다.
        if (error instanceof ApiError || signal?.aborted) throw error;
        throw new ApiError('서버에 연결하지 못했어요. 네트워크 상태를 확인해 주세요.');
    } finally {
        clearTimeout(timer);
        signal?.removeEventListener('abort', abort);
    }
}
