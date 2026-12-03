import { Feather } from '@expo/vector-icons';
import { Pressable, Text, View } from 'react-native';

import { colors } from '@/styles/tokens';
import type { MapFacility } from '@/types/facilities/facilities.type';

interface FacilityDetailsCardProps {
    facility: MapFacility;
    onClose: () => void;
    onOpenLink: (url: string) => void | Promise<void>;
}

export default function FacilityDetailsCard({
    facility,
    onClose,
    onOpenLink,
}: FacilityDetailsCardProps) {
    const directionsUrl = 'https://map.kakao.com/link/to/' +
        encodeURIComponent(facility.name) + ',' +
        facility.latitude + ',' + facility.longitude;

    return (
        <View className="overflow-hidden rounded-2xl border border-line-strong bg-surface">
            <View className="gap-4 p-5">
                <View className="flex-row items-start gap-3">
                    <View className="h-11 w-11 items-center justify-center rounded-xl bg-mint-soft">
                        <Feather name="plus-square" size={22} color={colors['brand-deep']} />
                    </View>
                    <View className="flex-1 gap-2">
                        <Text className="font-pretendard-bold text-[18px] leading-6 text-ink">
                            {facility.name}
                        </Text>
                        <View className="flex-row flex-wrap gap-1.5">
                            {facility.isDeliveryHospital && (
                                <View className="rounded-md bg-mint-soft px-2 py-1">
                                    <Text className="font-pretendard-medium text-[10px] text-brand-deep">
                                        분만 가능
                                    </Text>
                                </View>
                            )}
                            {facility.hasNestepDoctor && (
                                <View className="rounded-md bg-field px-2 py-1">
                                    <Text
                                        className="font-pretendard-medium text-[10px]"
                                        style={{ color: colors['map-nestep'] }}
                                    >
                                        NESTEP 의료진 소속
                                    </Text>
                                </View>
                            )}
                        </View>
                    </View>
                    <Pressable
                        accessibilityRole="button"
                        accessibilityLabel="병원 선택 해제"
                        hitSlop={10}
                        onPress={onClose}
                        className="h-7 w-7 items-center justify-center"
                    >
                        <Feather name="x" size={18} color={colors.muted} />
                    </Pressable>
                </View>
                <View className="h-px bg-line" />
                <View className="gap-3">
                    <View className="flex-row items-start gap-2.5">
                        <Feather name="map-pin" size={15} color={colors.muted} />
                        <Text className="flex-1 font-pretendard text-[12px] leading-5 text-body">
                            {facility.address}
                        </Text>
                    </View>
                    <View className="flex-row items-center gap-2.5">
                        <Feather name="phone" size={15} color={colors.muted} />
                        <Text className="flex-1 font-pretendard text-[12px] text-body">
                            {facility.phone || '등록된 전화번호가 없습니다.'}
                        </Text>
                    </View>
                </View>
            </View>
            <View className="flex-row gap-2 border-t border-line px-5 py-3">
                <Pressable
                    accessibilityRole="button"
                    accessibilityState={{ disabled: !facility.phone }}
                    disabled={!facility.phone}
                    onPress={() => {
                        if (facility.phone) void onOpenLink('tel:' + facility.phone);
                    }}
                    className="h-11 flex-1 flex-row items-center justify-center gap-2 rounded-xl border border-outline bg-surface active:opacity-70"
                    style={{ opacity: facility.phone ? 1 : 0.4 }}
                >
                    <Feather name="phone" size={16} color={colors.ink} />
                    <Text className="font-pretendard-bold text-[13px] text-ink">전화하기</Text>
                </Pressable>
                <Pressable
                    accessibilityRole="button"
                    onPress={() => void onOpenLink(directionsUrl)}
                    className="h-11 flex-1 flex-row items-center justify-center gap-2 rounded-xl bg-ink active:opacity-70"
                >
                    <Feather name="navigation" size={16} color={colors.surface} />
                    <Text className="font-pretendard-bold text-[13px] text-white">길찾기</Text>
                </Pressable>
            </View>
        </View>
    );
}
