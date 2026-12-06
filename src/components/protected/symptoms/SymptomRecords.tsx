import { Ionicons } from '@expo/vector-icons';
import { useInfiniteQuery, useQuery } from '@tanstack/react-query';
import { router } from 'expo-router';
import type { ReactNode } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import {
    getSymptomDetail,
    getSymptomList,
    getSymptomSummary,
    symptomKey,
    type SymptomCondition,
    type SymptomItem,
} from '@/api/pregnancies/symptom.api';
import AppHeader from '@/components/common/AppHeader';
import GuardianReadOnlyBanner from '@/components/protected/GuardianReadOnlyBanner';
import { formatDayTitle, SYMPTOM_LABELS } from '@/lib/calendar/date';
import { colors } from '@/styles/tokens';

const PAGE_SIZE = 6;
const card = 'rounded-[20px] border border-outline bg-surface p-4';
const heading = 'font-pretendard-extrabold text-[20px] text-ink';
const label = 'font-pretendard text-[13px] text-muted';
const copy = 'font-pretendard text-[14px] leading-[22px] text-ink';

const CONDITION_LABELS: Record<SymptomCondition, string> = {
    VERY_GOOD: '아주 좋음',
    GOOD: '좋음',
    NORMAL: '보통',
    BAD: '나쁨',
    VERY_BAD: '아주 나쁨',
};

const symptomText = (items: SymptomItem[]) =>
    items.map((item) => `${SYMPTOM_LABELS[item.type] ?? item.type}${item.intensity ? ` ${item.intensity}/5` : ''}`).join(', ') ||
    '증상 없음';

function Frame({ title, children, pregnancyId }: { title: string; children: ReactNode; pregnancyId: string }) {
    return (
        <SafeAreaView className="flex-1 bg-field">
            <AppHeader title={title} />
            <ScrollView contentContainerClassName="gap-3 px-4 pb-8 pt-5">
                <GuardianReadOnlyBanner pregnancyId={pregnancyId} />
                {children}
            </ScrollView>
        </SafeAreaView>
    );
}

function Action({ text, onPress, disabled = false }: { text: string; onPress: () => void; disabled?: boolean }) {
    return (
        <Pressable
            accessibilityRole="button"
            disabled={disabled}
            onPress={onPress}
            className="min-h-[46px] items-center justify-center rounded-full bg-brand px-5 active:opacity-70 disabled:opacity-50"
        >
            <Text className="font-pretendard-bold text-sm text-white">{text}</Text>
        </Pressable>
    );
}

function LoadError({ message, retry }: { message: string; retry: () => void }) {
    return (
        <View className={`${card} gap-3`}>
            <Text accessibilityRole="alert" className={copy}>{message}</Text>
            <Action text="다시 시도" onPress={retry} />
        </View>
    );
}

/** 증상일지 목록: 이번 달 요약과 기록 목록. 조회 전용이라 보호자도 같은 화면을 봅니다. */
export function SymptomRecordsList({ pregnancyId }: { pregnancyId: string }) {
    const summary = useQuery({
        queryKey: [symptomKey, pregnancyId, 'summary'],
        queryFn: ({ signal }) => getSymptomSummary(pregnancyId, signal),
        retry: false,
    });
    const list = useInfiniteQuery({
        queryKey: [symptomKey, pregnancyId, 'list'],
        initialPageParam: 0,
        queryFn: ({ pageParam, signal }) => getSymptomList(pregnancyId, pageParam, PAGE_SIZE, signal),
        getNextPageParam: (result) => (result.has_more ? result.offset + result.items.length : undefined),
        retry: false,
        refetchOnMount: 'always',
    });
    const items = list.data?.pages.flatMap((page) => page.items) ?? [];

    return (
        <Frame title="증상일지" pregnancyId={pregnancyId}>
            <View className="mb-1 gap-1">
                <Text accessibilityRole="header" className={heading}>증상 기록</Text>
                <Text className={label}>날짜별로 기록된 컨디션과 증상을 확인할 수 있어요.</Text>
            </View>

            {summary.data && (
                <View className={`${card} gap-2`}>
                    <Text className="font-pretendard-bold text-[15px] text-ink">{summary.data.month}월 요약</Text>
                    <Text className={copy}>기록한 날 {summary.data.recorded_days}일</Text>
                    {summary.data.average_condition && (
                        <Text className={copy}>평균 컨디션 {CONDITION_LABELS[summary.data.average_condition]}</Text>
                    )}
                    {summary.data.top_symptoms.length > 0 && (
                        <Text className={copy}>
                            자주 나타난 증상{' '}
                            {summary.data.top_symptoms.map((item) => `${SYMPTOM_LABELS[item.type] ?? item.type} ${item.count}회`).join(', ')}
                        </Text>
                    )}
                </View>
            )}

            {list.isPending && <Text className={label}>증상 기록을 불러오는 중이에요.</Text>}
            {list.isError && <LoadError message={list.error.message} retry={() => void list.refetch()} />}
            {list.isSuccess && !items.length && (
                <View className={`${card} items-center gap-4 py-8`}>
                    <View className="size-16 items-center justify-center rounded-full bg-mint">
                        <Ionicons name="heart-outline" size={27} color={colors['brand-deep']} />
                    </View>
                    <Text className="text-center font-pretendard-bold text-[16px] text-ink">아직 기록된 증상이 없어요</Text>
                </View>
            )}
            {items.map((item) => (
                <Pressable
                    key={item.id}
                    accessibilityRole="button"
                    onPress={() =>
                        router.push({
                            pathname: '/pregnancies/[pregnancyId]/symptoms/[symptomsId]',
                            params: { pregnancyId, symptomsId: String(item.id) },
                        })
                    }
                    className={`${card} flex-row items-center gap-3 active:bg-mint`}
                >
                    <View className="min-w-0 flex-1 gap-1">
                        <Text className={label}>{formatDayTitle(item.record_date)}</Text>
                        <Text className="font-pretendard-bold text-[15px] text-ink">{CONDITION_LABELS[item.condition]}</Text>
                        <Text numberOfLines={2} className={label}>{symptomText(item.symptoms)}</Text>
                    </View>
                    <Ionicons name="chevron-forward" size={17} color={colors.muted} />
                </Pressable>
            ))}
            {list.hasNextPage && (
                <Action
                    text={list.isFetchingNextPage ? '불러오는 중…' : '이전 기록 더보기'}
                    disabled={list.isFetchingNextPage}
                    onPress={() => void list.fetchNextPage()}
                />
            )}
        </Frame>
    );
}

/** 증상일지 상세: 한 날의 컨디션·증상·메모와 이번 주 컨디션 */
export function SymptomRecordScreen({ pregnancyId, recordId }: { pregnancyId: string; recordId: string }) {
    const query = useQuery({
        queryKey: [symptomKey, pregnancyId, 'detail', recordId],
        queryFn: ({ signal }) => getSymptomDetail(pregnancyId, recordId, signal),
        retry: false,
    });
    const record = query.data;

    return (
        <Frame title="증상일지 상세" pregnancyId={pregnancyId}>
            {query.isPending && <Text className={label}>증상 기록을 불러오는 중이에요.</Text>}
            {query.isError && <LoadError message={query.error.message} retry={() => void query.refetch()} />}
            {record && (
                <>
                    <View className={`${card} gap-2`}>
                        <Text className={label}>{formatDayTitle(record.record_date)}</Text>
                        <Text accessibilityRole="header" className={heading}>{CONDITION_LABELS[record.condition]}</Text>
                        <Text className={copy}>{symptomText(record.symptoms)}</Text>
                        {!!record.memo && <Text className={copy}>{record.memo}</Text>}
                    </View>
                    <View className={`${card} gap-2`}>
                        <Text className="font-pretendard-bold text-[15px] text-ink">이번 주 컨디션</Text>
                        {record.week.map((day) => (
                            <View key={day.date} className="flex-row items-center justify-between">
                                <Text className={label}>{formatDayTitle(day.date)}</Text>
                                <Text className={copy}>{day.condition ? CONDITION_LABELS[day.condition] : '기록 없음'}</Text>
                            </View>
                        ))}
                    </View>
                </>
            )}
        </Frame>
    );
}
