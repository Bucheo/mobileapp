import { useLocalSearchParams } from 'expo-router';
import { PrenatalRecordScreen } from '@/components/protected/records/PrenatalRecords';

export default function RecordDetailScreen() {
    const { pregnancyId, recordId } = useLocalSearchParams<{ pregnancyId: string; recordId: string }>();
    return <PrenatalRecordScreen pregnancyId={pregnancyId} recordId={recordId} />;
}
