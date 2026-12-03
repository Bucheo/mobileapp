import { ApiError } from '@/api/client';

/** 4xx 는 다시 요청해도 같은 결과이므로, 그 밖의 실패만 한 번 다시 시도합니다. */
export function shouldRetry(failureCount: number, error: Error): boolean {
    const status = error instanceof ApiError ? error.status : undefined;
    if (status && status >= 400 && status < 500) return false;
    return failureCount < 1;
}
