import { useLocalSearchParams } from 'expo-router';
import { PrenatalRecordsList } from '@/components/protected/records/PrenatalRecords';

export default function RecordsScreen() {
    const { pregnancyId } = useLocalSearchParams<{ pregnancyId: string }>();
    return <PrenatalRecordsList key={pregnancyId} pregnancyId={pregnancyId} />;
}
