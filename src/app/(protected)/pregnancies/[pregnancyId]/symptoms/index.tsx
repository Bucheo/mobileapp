import { useLocalSearchParams } from 'expo-router';

import { SymptomRecordsList } from '@/components/protected/symptoms/SymptomRecords';

export default function SymptomsScreen() {
    const { pregnancyId } = useLocalSearchParams<{ pregnancyId: string }>();
    return <SymptomRecordsList key={pregnancyId} pregnancyId={pregnancyId} />;
}
