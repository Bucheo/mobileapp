import { useLocalSearchParams } from 'expo-router';

import DayScheduleView from '@/components/protected/calendar/DayScheduleView';

export default function CalendarDayScreen() {
    const { pregnancyId, date } = useLocalSearchParams<{ pregnancyId: string; date: string }>();
    return <DayScheduleView key={`${pregnancyId}:${date}`} pregnancyId={pregnancyId} dateKey={date} />;
}
