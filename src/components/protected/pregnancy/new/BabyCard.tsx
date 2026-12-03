import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { Image, Pressable, Text, TextInput, View } from 'react-native';

import { GENDERS, ORDINALS, type BabyForm, type GenderIndex } from '@/lib/protected/pregnancy/newForm';
import { cn } from '@/lib/utils';
import { colors } from '@/styles/tokens';

interface BabyCardProps {
    baby: BabyForm;
    index: number;
    onChange: (patch: Partial<BabyForm>) => void;
    /** 첫째 태아는 삭제할 수 없으므로 없으면 삭제 버튼을 숨깁니다. */
    onRemove?: () => void;
}

/** 태아 한 명의 태명·성별 입력 카드 */
export default function BabyCard({ baby, index, onChange, onRemove }: BabyCardProps) {
    const [focused, setFocused] = useState(false);

    return (
        <View className="rounded-[20px] border border-line-strong bg-[#F8F9FA] p-[16px]">
            <View className="flex-row items-center gap-[12px]">
                <Image
                    source={require('../../../../../assets/images/pregnancy/baby-image.png')}
                    style={{ width: 48, height: 48, borderRadius: 24 }}
                />
                <View className="flex-1">
                    <Text className="font-pretendard-bold text-[15px] leading-[22px] text-ink">
                        {`${ORDINALS[index] ?? `${index + 1}번째`} 태아`}
                    </Text>
                </View>
                {onRemove && (
                    <Pressable
                        accessibilityRole="button"
                        accessibilityLabel="태아 삭제"
                        onPress={onRemove}
                        className="size-[36px] items-center justify-center rounded-full border border-outline bg-white"
                    >
                        <Ionicons name="trash-outline" size={16} color={colors.muted} />
                    </Pressable>
                )}
            </View>

            <Text className="mb-[8px] mt-[16px] font-pretendard-bold text-[13px] text-ink">
                태명<Text className="text-brand">{'  '}*</Text>
            </Text>
            <View
                className={cn(
                    'h-[52px] flex-row items-center rounded-[12px] border bg-white px-[16px]',
                    focused ? 'border-brand' : 'border-outline',
                )}
            >
                <TextInput
                    value={baby.name}
                    onChangeText={(name) => onChange({ name })}
                    onFocus={() => setFocused(true)}
                    onBlur={() => setFocused(false)}
                    placeholder="태명을 입력해 주세요"
                    placeholderTextColor={colors.faint}
                    maxLength={20}
                    returnKeyType="done"
                    className="h-full min-w-0 flex-1 font-pretendard text-[16px] text-ink"
                />
                {baby.name !== '' && (
                    <Pressable accessibilityLabel="태명 지우기" onPress={() => onChange({ name: '' })} hitSlop={8}>
                        <Ionicons name="close-circle" size={18} color={colors.disabled} />
                    </Pressable>
                )}
            </View>

            <Text className="mb-[8px] mt-[16px] font-pretendard-bold text-[13px] text-ink">
                성별<Text className="font-pretendard text-[12px] text-muted">{'  '}(선택)</Text>
            </Text>
            <View className="h-[48px] flex-row rounded-full bg-field p-[4px]">
                {GENDERS.map((label, k) => {
                    const on = baby.gender === k;
                    return (
                        <Pressable
                            key={label}
                            accessibilityRole="button"
                            accessibilityState={{ selected: on }}
                            // 선택한 항목을 다시 누르면 선택이 해제됩니다. (서버에는 UNKNOWN 으로 전달)
                            onPress={() => onChange({ gender: on ? -1 : (k as GenderIndex) })}
                            className={cn('flex-1 items-center justify-center rounded-full', on && 'bg-brand')}
                        >
                            <Text
                                className={cn(
                                    'font-pretendard text-[14px]',
                                    on ? 'font-pretendard-bold text-white' : 'text-muted',
                                )}
                            >
                                {label}
                            </Text>
                        </Pressable>
                    );
                })}
            </View>
        </View>
    );
}
