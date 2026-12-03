import { useSyncExternalStore } from 'react';

import PregnancyNewForm from '@/components/protected/pregnancy/new/PregnancyNewForm';

const subscribe = () => () => {};

export default function PregnancyNewScreen() {
    // 웹은 서버에서 한 번 그린 HTML 을 클라이언트가 이어받는데(hydration), 이 입력 폼은 서버 HTML 과 구조가 달라
    // 불일치 오류가 납니다. 로그인 후에만 보이는 화면이라 서버 렌더링이 필요 없으므로 마운트 후에 그립니다.
    // 서버(hydration 전)에서는 false, 클라이언트에서는 true 를 돌려줍니다.
    const isClient = useSyncExternalStore(subscribe, () => true, () => false);
    if (!isClient) return null;

    return <PregnancyNewForm />;
}
