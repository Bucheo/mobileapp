import { Ionicons } from '@expo/vector-icons';
import { useQuery } from '@tanstack/react-query';
import { useMemo, useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { getCalendarDayApi, getCalendarMonthApi } from '@/api/calendar/calendar.api';
import { getPregnancyHomeApi } from '@/api/pregnancies/pregnancy-home.api';
import AppHeader from '@/components/common/AppHeader';
import ErrorComponent from '@/components/common/ErrorComponent';
import Loading from '@/components/common/Loading';
import GuardianReadOnlyBanner from '@/components/protected/GuardianReadOnlyBanner';
import { formatGestation, getTodayKey, kstDateKey, parseDateKey, shiftMonth } from '@/lib/calendar/date';
import { shouldRetry } from '@/lib/query';
import { colors, layout } from '@/styles/tokens';
import type { CalendarFilter, CalendarKind, CalendarScheduleDTO } from '@/types/calendar/calendar.type';

import AllSchedulesSheet from './AllSchedulesSheet';
import CalendarGrid from './CalendarGrid';
import { CALENDAR_KINDS, FILTER_ACTIVE_BG } from './calendarKinds';
import DayDetailCard from './DayDetailCard';
import ScheduleFormSheet from './ScheduleFormSheet';

type ModalState = { type: 'none' } | { type: 'all' } | { type: 'form'; schedule: CalendarScheduleDTO | null };

const FILTERS: { id: CalendarFilter; label: string }[] = [
    { id: 'all', label: '전체' },
    { id: 'schedule', label: CALENDAR_KINDS.schedule.label },
    { id: 'record', label: CALENDAR_KINDS.record.label },
    { id: 'symptom', label: CALENDAR_KINDS.symptom.label },
];

const byTime = (a: CalendarScheduleDTO, b: CalendarScheduleDTO) =>
    new Date(a.calender_schedule_time).getTime() - new Date(b.calender_schedule_time).getTime();

const isDateKey = (value: string | undefined): value is string =>
    !!value && /^20\d\d-\d\d-\d\d$/.test(value) && new Date(value).toISOString().slice(0, 10) === value;

interface CalendarViewProps {
    pregnancyId: string;
    /** 처음에 선택할 날짜(YYYY-MM-DD). 없으면 오늘입니다. */
    initialDate?: string;
}

/** 임신 케어 캘린더: 월간 달력, 날짜별 상세, 일정 추가·수정·삭제 */
export default function CalendarView({ pregnancyId, initialDate }: CalendarViewProps) {
    const insets = useSafeAreaInsets();
    const validId = /^\d+$/.test(pregnancyId) && Number(pregnancyId) > 0;

    const [todayKey] = useState(getTodayKey);
    const startKey = isDateKey(initialDate) ? initialDate : todayKey;
    const [selectedKey, setSelectedKey] = useState(startKey);
    const [view, setView] = useState(() => {
        const { year, month } = parseDateKey(startKey);
        return { year, month };
    });
    const [filter, setFilter] = useState<CalendarFilter>('all');
    const [modal, setModal] = useState<ModalState>({ type: 'none' });

    const monthQuery = useQuery({
        queryKey: ['calendar', 'month', pregnancyId, view.year, view.month],
        queryFn: ({ signal }) => getCalendarMonthApi(pregnancyId, view.year, view.month, signal),
        enabled: validId,
        retry: shouldRetry,
    });
    const dayQuery = useQuery({
        queryKey: ['calendar', 'day', pregnancyId, selectedKey],
        queryFn: ({ signal }) => getCalendarDayApi(pregnancyId, selectedKey, signal),
        enabled: validId,
        retry: shouldRetry,
    });
    // 임신 주수 계산용(기준일의 주·일). 실패해도 캘린더는 그대로 보여 줍니다.
    const homeQuery = useQuery({
        queryKey: ['pregnancy-home', pregnancyId],
        queryFn: ({ signal }) => getPregnancyHomeApi(pregnancyId, signal),
        enabled: validId,
        retry: false,
    });

    const monthSchedules = useMemo(() => [...(monthQuery.data?.schedules ?? [])].sort(byTime), [monthQuery.data]);
    const kindsByDate = useMemo(() => {
        const map = new Map<string, Set<CalendarKind>>();
        const add = (key: string, kind: CalendarKind) => map.set(key, (map.get(key) ?? new Set()).add(kind));
        for (const schedule of monthSchedules) add(kstDateKey(schedule.calender_schedule_time), 'schedule');
        for (const record of monthQuery.data?.prenatal_records ?? []) add(record.date, 'record');
        for (const symptom of monthQuery.data?.symptom_records ?? []) add(symptom.date, 'symptom');
        return map;
    }, [monthSchedules, monthQuery.data]);

    const home = homeQuery.data;
    // 승인된 보호자는 일정을 볼 수만 있습니다. (서버도 쓰기를 막습니다.)
    const readOnly = home?.viewer_role === 'guardian';
    const openForm = (schedule: CalendarScheduleDTO | null) => {
        if (!readOnly) setModal({ type: 'form', schedule });
    };
    const gestationOf = (dateKey: string) =>
        home ? formatGestation(home.gestational_weeks, home.gestational_days, home.as_of_date, dateKey) : null;

    const day = dayQuery.data;
    const daySchedules = useMemo(() => [...(day?.schedules ?? [])].sort(byTime), [day]);

    // 이웃 달의 날짜를 누르면 그 달로 넘어갑니다.
    const selectDate = (dateKey: string) => {
        const { year, month } = parseDateKey(dateKey);
        setSelectedKey(dateKey);
        setView({ year, month });
    };
    const moveMonth = (delta: number) => setView((current) => shiftMonth(current.year, current.month, delta));
    const closeModal = () => setModal({ type: 'none' });

    const modalDateKey =
        modal.type === 'form' && modal.schedule ? kstDateKey(modal.schedule.calender_schedule_time) : selectedKey;

    function renderBody() {
        if (!validId) return <ErrorComponent message="임신 정보를 찾을 수 없어요." onRetry={() => undefined} />;
        const fatal = monthQuery.error ?? dayQuery.error;
        const status = (fatal as { status?: number } | null)?.status;
        if (status === 404) return <ErrorComponent message="임신 정보를 찾을 수 없어요." onRetry={() => void monthQuery.refetch()} />;

        return (
            <ScrollView
                contentContainerStyle={{ padding: 16, gap: 16, paddingBottom: 40 + insets.bottom }}
                showsVerticalScrollIndicator={false}
            >
                <View>
                    <Text className="font-pretendard-extrabold text-[24px] text-ink">캘린더</Text>
                    <Text className="mt-[4px] font-pretendard text-[13px] text-muted">날짜를 눌러 그날의 기록을 확인해요</Text>
                </View>

                <View className="flex-row items-center justify-center gap-[12px]">
                    <Pressable
                        accessibilityRole="button"
                        onPress={() => selectDate(todayKey)}
                        hitSlop={8}
                        className="absolute right-0 h-[30px] justify-center rounded-full border border-outline px-[12px]"
                    >
                        <Text className="font-pretendard-bold text-[12px] text-body">오늘</Text>
                    </Pressable>
                    <Pressable
                        accessibilityRole="button"
                        accessibilityLabel="이전 달"
                        hitSlop={10}
                        onPress={() => moveMonth(-1)}
                        className="h-[32px] w-[32px] items-center justify-center rounded-full bg-field"
                    >
                        <Ionicons name="chevron-back" size={16} color={colors.body} />
                    </Pressable>
                    <Text accessibilityLiveRegion="polite" className="min-w-[132px] text-center font-pretendard-extrabold text-[19px] text-ink">
                        {view.year}년 {view.month}월
                    </Text>
                    <Pressable
                        accessibilityRole="button"
                        accessibilityLabel="다음 달"
                        hitSlop={10}
                        onPress={() => moveMonth(1)}
                        className="h-[32px] w-[32px] items-center justify-center rounded-full bg-field"
                    >
                        <Ionicons name="chevron-forward" size={16} color={colors.body} />
                    </Pressable>
                </View>

                <View className="flex-row items-center justify-center gap-[8px]">
                    {FILTERS.map(({ id, label }) => {
                        const active = filter === id;
                        const dot = id === 'all' ? null : CALENDAR_KINDS[id].color;
                        return (
                            <Pressable
                                key={id}
                                accessibilityRole="button"
                                accessibilityState={{ selected: active }}
                                onPress={() => setFilter(id)}
                                className="h-[34px] flex-row items-center gap-[6px] rounded-full px-[14px]"
                                style={active ? { backgroundColor: FILTER_ACTIVE_BG } : undefined}
                            >
                                {dot && <View className="h-[7px] w-[7px] rounded-full" style={{ backgroundColor: dot }} />}
                                <Text
                                    className={`text-[13px] ${active ? 'font-pretendard-bold text-white' : 'font-pretendard-semibold text-body'}`}
                                >
                                    {label}
                                </Text>
                            </Pressable>
                        );
                    })}
                </View>

                <View>
                    <CalendarGrid
                        year={view.year}
                        month={view.month}
                        selectedKey={selectedKey}
                        todayKey={todayKey}
                        filter={filter}
                        kindsByDate={kindsByDate}
                        onSelect={selectDate}
                    />
                    {monthQuery.isPending && <Loading />}
                    {monthQuery.isError && (
                        <ErrorComponent
                            message={monthQuery.error.message || '캘린더를 불러오지 못했어요.'}
                            onRetry={() => void monthQuery.refetch()}
                        />
                    )}
                </View>

                <View className="flex-row items-start gap-[8px] px-[2px]">
                    <Ionicons name="information-circle-outline" size={16} color={colors.muted} />
                    <Text className="flex-1 font-pretendard text-[12px] leading-[17px] text-muted">
                        일정은 병원에서 등록한 진료기록과 자동으로 연동돼요. 자세한 진료내용은 병원에 문의하세요.
                    </Text>
                </View>

                <DayDetailCard
                    pregnancyId={pregnancyId}
                    dateKey={selectedKey}
                    isToday={selectedKey === todayKey}
                    gestation={gestationOf(selectedKey)}
                    filter={filter}
                    day={day}
                    loading={dayQuery.isPending}
                    error={dayQuery.isError ? (dayQuery.error.message || '날짜별 일정을 불러오지 못했어요.') : null}
                    monthSchedules={monthSchedules}
                    onRetry={() => void dayQuery.refetch()}
                    onSelectDate={selectDate}
                    readOnly={readOnly}
                    onSelectSchedule={openForm}
                    onShowAll={() => setModal({ type: 'all' })}
                    onAdd={() => openForm(null)}
                />
            </ScrollView>
        );
    }

    return (
        <View className="flex-1 items-center bg-canvas">
            <View className="flex-1 bg-field" style={{ width: '100%', maxWidth: layout.maxWidth, paddingTop: insets.top }}>
                <AppHeader title="캘린더" />
                {readOnly && (
                    <View className="px-[16px] pt-[12px]">
                        <GuardianReadOnlyBanner pregnancyId={pregnancyId} />
                    </View>
                )}
                {renderBody()}
            </View>

            {modal.type === 'all' && (
                <AllSchedulesSheet
                    dateKey={selectedKey}
                    gestation={gestationOf(selectedKey)}
                    schedules={daySchedules}
                    onSelect={openForm}
                    onClose={closeModal}
                />
            )}
            {modal.type === 'form' && (
                <ScheduleFormSheet
                    key={modal.schedule?.id ?? 'new'}
                    pregnancyId={pregnancyId}
                    schedule={modal.schedule}
                    dateKey={modalDateKey}
                    gestation={gestationOf(modalDateKey)}
                    onClose={closeModal}
                />
            )}
        </View>
    );
}
