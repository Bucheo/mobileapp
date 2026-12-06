import { useLocalSearchParams } from 'expo-router';

import { SymptomRecordScreen } from '@/components/protected/symptoms/SymptomRecords';

export default function SymptomDetailScreen() {
    const { pregnancyId, symptomsId } = useLocalSearchParams<{ pregnancyId: string; symptomsId: string }>();
    return <SymptomRecordScreen key={`${pregnancyId}:${symptomsId}`} pregnancyId={pregnancyId} recordId={symptomsId} />;
}
