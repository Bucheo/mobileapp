import { LOGIN_REQUIRED_MESSAGE } from "@/lib/authFetch";

// 개발 중에 서버 요청이 실패하면 앱에 담긴 데이터를 대신 씁니다. (출시용 빌드에서는 오류를 그대로 알립니다)
// local 이 undefined 를 돌려주면 대신할 데이터가 없는 것이므로 서버 오류를 그대로 던집니다.
export const withLocalFallback = async <T>(request: Promise<T>, local: () => Promise<T | undefined>): Promise<T> => {
    try {
        return await request;
    } catch (error) {
        const loginRequired = error instanceof Error && error.message === LOGIN_REQUIRED_MESSAGE;
        const fallback = __DEV__ && !loginRequired ? await local() : undefined;
        if (fallback === undefined) throw error;
        console.warn("[베이비샵] 서버에 연결하지 못해 앱에 담긴 데이터를 씁니다.", error);
        return fallback;
    }
};
