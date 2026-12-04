import { useLocalSearchParams } from 'expo-router';

import MyHomeView from '@/components/protected/my/MyHomeView';

export default function PregnancyHomeScreen() {
    const { pregnancyId } = useLocalSearchParams<{ pregnancyId: string }>();
    return <MyHomeView key={pregnancyId} pregnancyId={pregnancyId} />;
}
