import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useEffect, useState, type ReactNode } from 'react';
import { ActivityIndicator, KeyboardAvoidingView, Platform, Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { createPregnancyApi, getCurrentPregnancyApi } from '@/api/pregnancies/pregnancy.api';
import {
    buildCreateRequest,
    changeHistoryValue,
    formatDate,
    HISTORY_META,
    MAX_BABIES,
    type BabyForm,
    type History,
} from '@/lib/protected/pregnancy/newForm';
import { cn } from '@/lib/utils';
import { colors, layout } from '@/styles/tokens';

import BabyCard from './BabyCard';
import CalendarSheet from './CalendarSheet';
import CountStepper from './CountStepper';

function Section({ title, badge, description, children }: {
    title: string;
    badge?: string;
    description?: string;
    children: ReactNode;
}) {
    return (
        <View className="bg-white px-[20px] pb-[24px] pt-[24px]">
            <View className="flex-row items-center gap-[8px]">
                <Text className="font-pretendard-bold text-[18px] leading-[26px] text-ink">{title}</Text>
                {badge && (
                    <View className="rounded-full bg-mint px-[8px] py-[2px]">
                        <Text className="font-pretendard-bold text-[12px] leading-[16px] text-brand-deep">{badge}</Text>
                    </View>
                )}
            </View>
            {description && (
                <Text className="mt-[4px] font-pretendard text-[13px] leading-[19px] text-muted">{description}</Text>
            )}
            <View className="mt-[16px]">{children}</View>
        </View>
    );
}

function Label({ text, required, optional }: { text: string; required?: boolean; optional?: boolean }) {
    return (
        <Text className="mb-[8px] font-pretendard-bold text-[13px] text-ink">
            {text}
            {required && <Text className="text-brand">{'  '}*</Text>}
            {optional && <Text className="font-pretendard text-[12px] text-muted">{'  '}(선택)</Text>}
        </Text>
    );
}

/** 숫자만 받는 입력칸 + 오른쪽 단위 ("주", "일") */
function UnitInput({ value, unit, onChangeText, label }: {
    value: string;
    unit: string;
    onChangeText: (text: string) => void;
    label: string;
}) {
    const [focused, setFocused] = useState(false);
    return (
        <View
            className={cn(
                'h-[52px] flex-1 flex-row items-center rounded-[12px] border bg-white px-[16px]',
                focused ? 'border-brand' : 'border-outline',
            )}
        >
            <TextInput
                accessibilityLabel={label}
                value={value}
                onChangeText={(text) => onChangeText(text.replace(/\D/g, ''))}
                onFocus={() => setFocused(true)}
                onBlur={() => setFocused(false)}
                keyboardType="number-pad"
                maxLength={2}
                className="h-full min-w-0 flex-1 font-pretendard text-[16px] text-ink"
            />
            <Text className="font-pretendard text-[15px] text-muted">{unit}</Text>
        </View>
    );
}

/** 임신 등록 화면 (웹 프론트의 임신 등록과 같은 항목·규칙) */
export default function PregnancyNewForm() {
    const insets = useSafeAreaInsets();
    const [weeks, setWeeks] = useState('');
    const [days, setDays] = useState('');
    const [lmp, setLmp] = useState<Date | null>(null);
    const [calendarOpen, setCalendarOpen] = useState(false);
    const [babies, setBabies] = useState<BabyForm[]>([{ id: 1, name: '', gender: -1 }]);
    const [nextId, setNextId] = useState(2);
    const [history, setHistory] = useState<History>([0, 0, 0]);
    const [submitting, setSubmitting] = useState(false);
    const [submitError, setSubmitError] = useState('');

    // 이미 임신 정보가 등록되어 있으면 등록 화면 대신 상세 화면으로 보냅니다.
    useEffect(() => {
        let cancelled = false;
        getCurrentPregnancyApi()
            .then((result) => {
                if (!cancelled && result.data) router.replace(`/pregnancies/${result.data.id}`);
            })
            .catch(() => {
                // 조회에 실패해도 등록은 시도할 수 있습니다. (서버가 중복 등록을 막습니다)
            });
        return () => {
            cancelled = true;
        };
    }, []);

    const updateBaby = (id: number, patch: Partial<BabyForm>) =>
        setBabies((prev) => prev.map((baby) => (baby.id === id ? { ...baby, ...patch } : baby)));

    const addBaby = () => {
        if (babies.length >= MAX_BABIES) return;
        setBabies((prev) => [...prev, { id: nextId, name: '', gender: -1 }]);
        setNextId((prev) => prev + 1);
    };

    const removeBaby = (id: number) => setBabies((prev) => prev.filter((baby) => baby.id !== id));

    const handleSubmit = async () => {
        if (submitting) return;
        const built = buildCreateRequest({ weeks, days, lmp, babies, history });
        if ('error' in built) {
            setSubmitError(built.error);
            return;
        }

        setSubmitting(true);
        setSubmitError('');
        try {
            const result = await createPregnancyApi(built.dto);
            const pregnancyId = result.data?.pregnancy.id;
            if (pregnancyId === undefined) throw new Error('등록 결과를 확인할 수 없습니다.');
            // 등록 화면이 히스토리에 남지 않도록 replace 로 이동합니다.
            router.replace(`/pregnancies/${pregnancyId}`);
        } catch (e) {
            setSubmitError(e instanceof Error ? e.message : '임신 정보 등록에 실패했습니다.');
        } finally {
            setSubmitting(false);
        }
    };

    const goBack = () => (router.canGoBack() ? router.back() : router.replace('/'));

    return (
        <View className="flex-1 items-center bg-canvas">
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : undefined}
                style={{ flex: 1, width: '100%', maxWidth: layout.maxWidth }}
            >
                <View className="flex-1 bg-white" style={{ paddingTop: insets.top }}>
                    {/* 헤더 */}
                    <View className="h-[51px] flex-row items-center justify-center border-b border-line-strong">
                        <Pressable
                            accessibilityRole="button"
                            accessibilityLabel="뒤로 가기"
                            onPress={goBack}
                            hitSlop={8}
                            className="absolute left-[8px] p-[10px]"
                        >
                            <Ionicons name="chevron-back" size={24} color={colors.ink} />
                        </Pressable>
                        <Text className="font-pretendard-medium text-[16px] text-ink">임신 등록</Text>
                    </View>

                    <ScrollView
                        className="flex-1 bg-canvas"
                        keyboardShouldPersistTaps="handled"
                        contentContainerStyle={{ paddingBottom: insets.bottom }}
                    >
                        <View className="bg-white px-[20px] pb-[20px] pt-[20px]">
                            <Text className="font-pretendard-bold text-[22px] leading-[30px] text-ink">
                                우리 아이를 등록해 주세요
                            </Text>
                            <Text className="mt-[4px] font-pretendard text-[13px] leading-[19px] text-muted">
                                아기와 함께하는 소중한 여정을 시작해 보세요.
                            </Text>
                        </View>

                        <View className="mt-[8px]">
                            <Section title="임신 정보">
                                <Label text="마지막 생리 시작일" required />
                                <Pressable
                                    accessibilityRole="button"
                                    accessibilityLabel="마지막 생리 시작일 선택"
                                    onPress={() => setCalendarOpen(true)}
                                    className="h-[52px] flex-row items-center rounded-[12px] border border-outline bg-white px-[16px]"
                                >
                                    <Text
                                        className={cn(
                                            'flex-1 font-pretendard text-[16px]',
                                            lmp ? 'text-ink' : 'text-faint',
                                        )}
                                    >
                                        {lmp ? formatDate(lmp) : 'YYYY.MM.DD'}
                                    </Text>
                                    <Ionicons name="calendar-outline" size={20} color={lmp ? colors.brand : colors.muted} />
                                </Pressable>

                                <View className="mt-[20px]">
                                    <Label text="현재 임신 주수" optional />
                                </View>
                                <View className="flex-row gap-[8px]">
                                    <UnitInput label="임신 주수" value={weeks} unit="주" onChangeText={setWeeks} />
                                    <UnitInput label="임신 일수" value={days} unit="일" onChangeText={setDays} />
                                </View>
                                <View className="mt-[10px] gap-[4px]">
                                    {[
                                        '마지막 진료 때 안내받은 주수를 입력해 주세요.',
                                        '입력값이 없을 시 마지막 생리 시작일 기준으로 자동 계산됩니다.',
                                    ].map((text) => (
                                        <View key={text} className="flex-row items-center gap-[4px]">
                                            <Ionicons name="information-circle" size={14} color={colors.faint} />
                                            <Text className="flex-1 font-pretendard text-[12px] text-muted">{text}</Text>
                                        </View>
                                    ))}
                                </View>
                            </Section>
                        </View>

                        <View className="mt-[8px]">
                            <Section title="태아 정보" badge={`${babies.length}명`} description="쌍둥이 이상이라면 태아를 추가해 주세요.">
                                <View className="gap-[12px]">
                                    {babies.map((baby, i) => (
                                        <BabyCard
                                            key={baby.id}
                                            baby={baby}
                                            index={i}
                                            onChange={(patch) => updateBaby(baby.id, patch)}
                                            onRemove={i > 0 ? () => removeBaby(baby.id) : undefined}
                                        />
                                    ))}
                                    <Pressable
                                        accessibilityRole="button"
                                        accessibilityState={{ disabled: babies.length >= MAX_BABIES }}
                                        disabled={babies.length >= MAX_BABIES}
                                        onPress={addBaby}
                                        className={cn(
                                            'h-[52px] flex-row items-center justify-center gap-[6px] rounded-[16px] border-[1.5px] border-dashed border-brand/50 bg-white',
                                            babies.length >= MAX_BABIES && 'opacity-50',
                                        )}
                                    >
                                        <Ionicons name="add-circle" size={22} color={colors.brand} />
                                        <Text className="font-pretendard-bold text-[15px] text-brand-deep">태아 추가</Text>
                                    </Pressable>
                                </View>
                            </Section>
                        </View>

                        <View className="mt-[8px]">
                            <Section title="이전 임신·출산 이력" description="이번 임신은 제외하고 입력해 주세요.">
                                {HISTORY_META.map(({ label, description }, k) => (
                                    <View key={label}>
                                        {k > 0 && <View className="h-px bg-line" />}
                                        <CountStepper
                                            label={label}
                                            description={description}
                                            value={history[k]}
                                            min={k === 1 ? history[2] : 0}
                                            onChange={(delta) =>
                                                setHistory((prev) => changeHistoryValue(prev, k as 0 | 1 | 2, delta))
                                            }
                                        />
                                    </View>
                                ))}
                            </Section>
                        </View>

                                                <View className="bg-white px-[20px] pb-[32px] pt-[8px]">
                            {submitError !== '' && (
                                <Text accessibilityRole="alert" className="mb-[12px] text-center font-pretendard text-[13px] leading-[19px] text-red-500">
                                    {submitError}
                                </Text>
                            )}
                            <Pressable
                                accessibilityRole="button"
                                accessibilityState={{ disabled: submitting, busy: submitting }}
                                disabled={submitting}
                                onPress={handleSubmit}
                                className={cn('h-[56px] items-center justify-center rounded-full bg-brand', submitting && 'opacity-60')}
                            >
                                {submitting ? (
                                    <ActivityIndicator color="#fff" />
                                ) : (
                                    <Text className="font-pretendard-bold text-[17px] text-white">등록하기</Text>
                                )}
                            </Pressable>
                        </View>
                    </ScrollView>
                </View>
            </KeyboardAvoidingView>

            <CalendarSheet
                visible={calendarOpen}
                selected={lmp}
                onSelect={(date) => {
                    setLmp(date);
                    setCalendarOpen(false);
                }}
                onClose={() => setCalendarOpen(false)}
            />
        </View>
    );
}
