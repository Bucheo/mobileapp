import { useLocalSearchParams } from 'expo-router';
import { useSyncExternalStore } from 'react';

import PregnancyUpdateForm from '@/components/protected/pregnancy/update/PregnancyUpdateForm';

const subscribe = () => () => {};

export default function PregnancyUpdateScreen() {
    const { pregnancyId } = useLocalSearchParams<{ pregnancyId: string }>();
    // 등록 화면과 같은 이유로 웹에서는 hydration 불일치를 피하려 마운트 후에 그립니다.
    const isClient = useSyncExternalStore(subscribe, () => true, () => false);
    if (!isClient) return null;

    return <PregnancyUpdateForm pregnancyId={String(pregnancyId)} />;
}
