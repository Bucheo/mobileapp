import { useLocalSearchParams } from 'expo-router';

import CalendarView from '@/components/protected/calendar/CalendarView';

export default function CalendarScreen() {
    const { pregnancyId, date } = useLocalSearchParams<{ pregnancyId: string; date?: string }>();
    return <CalendarView key={`${pregnancyId}:${date ?? ''}`} pregnancyId={pregnancyId} initialDate={date} />;
}
