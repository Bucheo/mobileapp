import { useMemo, useState } from "react";
import { Linking, Pressable, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useQuery } from "@tanstack/react-query";

import {
    getHospitals,
    getNestepHospitals,
} from "@/api/facilities/facilities.api";
import AppHeader from "@/components/common/AppHeader";
import BottomNavigation from "@/components/common/BottomNavigation";
import KakaoMap from "@/components/protected/facilities/KakaoMap";
import { mergeMapFacilities } from "@/lib/facilities";
import type { FacilityFilter } from "@/types/facilities/facilities.type";

const FILTERS: { value: FacilityFilter; label: string }[] = [
    { value: "all", label: "전체" },
    { value: "delivery", label: "분만 가능" },
    { value: "nestep", label: "NESTEP 의료진 소속" },
];

export default function FacilitiesScreen() {
    const [filter, setFilter] = useState<FacilityFilter>("all");
    const [selectedId, setSelectedId] = useState<number | null>(null);

    const hospitalsQuery = useQuery({
        queryKey: ["facilities", "hospitals"],
        queryFn: ({ signal }) => getHospitals(signal),
        staleTime: 5 * 60 * 1000,
        retry: false,
    });

    const nestepQuery = useQuery({
        queryKey: ["facilities", "nestep-hospitals"],
        queryFn: ({ signal }) => getNestepHospitals(signal),
        staleTime: 5 * 60 * 1000,
        retry: false,
    });

    const allFacilities = useMemo(
        () =>
            mergeMapFacilities(
                hospitalsQuery.data ?? [],
                nestepQuery.data ?? [],
            ),
        [hospitalsQuery.data, nestepQuery.data],
    );

    const facilities = useMemo(
        () =>
            allFacilities.filter((facility) => {
                if (filter === "delivery") {
                    return facility.isDeliveryHospital;
                }

                if (filter === "nestep") {
                    return facility.hasNestepDoctor;
                }

                return true;
            }),
        [allFacilities, filter],
    );

    const selected =
        facilities.find((facility) => facility.id === selectedId) ?? null;

    async function openLink(url: string) {
        try {
            await Linking.openURL(url);
        } catch {
            console.warn("연결할 앱을 열지 못했습니다.");
        }
    }

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: "#F4F7F8" }}>
            <AppHeader title="주변 의료기관" />
            <View style={{ flex: 1 }}>
                <View style={{ gap: 8 }}>

                    <Text style={{ color: "#607783" }}>
                        지도에서 의료기관을 선택해 정보를 확인하세요.
                    </Text>
                </View>

                <View
                    style={{
                        flexDirection: "row",
                        flexWrap: "wrap",
                        gap: 8,
                    }}>
                    {FILTERS.map((item) => {
                        const active = filter === item.value;

                        return (
                            <Pressable
                                key={item.value}
                                accessibilityRole="button"
                                accessibilityState={{ selected: active }}
                                onPress={() => {
                                    setFilter(item.value);
                                    setSelectedId(null);
                                }}
                                style={{
                                    paddingHorizontal: 14,
                                    paddingVertical: 10,
                                    borderRadius: 20,
                                    backgroundColor: active ? "#148E8B" : "#FFFFFF",
                                }}>
                                <Text
                                    style={{
                                        color: active ? "#FFFFFF" : "#425D69",
                                    }}>
                                    {item.label}
                                </Text>
                            </Pressable>
                        );
                    })}
                </View>

                <Text style={{ color: "#607783", fontSize: 12 }}>
                    초록: 분만 가능 · 파랑: NESTEP · 보라: 두 조건 모두
                </Text>

                <View
                    style={{
                        height: 350,
                        flexShrink: 1,
                        borderRadius: 16,
                        overflow: "hidden",
                        backgroundColor: "#DDE8EB",
                    }}>
                    <KakaoMap facilities={facilities} onSelect={setSelectedId} />
                </View>
                <ScrollView contentContainerStyle={{ padding: 20, gap: 20 }}>
                    {(hospitalsQuery.isPending || nestepQuery.isPending) && (
                        <Text>의료기관 정보를 불러오는 중입니다.</Text>
                    )}

                    {hospitalsQuery.isError && (
                        <Text style={{ color: "#BA4438" }}>
                            분만 가능 병원 조회: {hospitalsQuery.error.message}
                        </Text>
                    )}

                    {nestepQuery.isError && (
                        <Text style={{ color: "#BA4438" }}>
                            의료진 소속 병원 조회: {nestepQuery.error.message}
                        </Text>
                    )}

                    {selected ? (
                        <View
                            style={{
                                padding: 20,
                                gap: 12,
                                borderRadius: 16,
                                backgroundColor: "#FFFFFF",
                            }}>
                            <Text style={{ fontSize: 18, fontWeight: "700" }}>
                                {selected.name}
                            </Text>

                            <Text>{selected.address}</Text>

                            <Text style={{ color: "#148E8B" }}>
                                {[
                                    selected.isDeliveryHospital
                                        ? "분만 가능"
                                        : null,
                                    selected.hasNestepDoctor
                                        ? "NESTEP 의료진 소속"
                                        : null,
                                ]
                                    .filter(Boolean)
                                    .join(" · ")}
                            </Text>

                            {selected.phone ? (
                                <Pressable
                                    accessibilityRole="button"
                                    onPress={() =>
                                        openLink(`tel:${selected.phone}`)
                                    }>
                                    <Text style={{ color: "#148E8B" }}>
                                        전화: {selected.phone}
                                    </Text>
                                </Pressable>
                            ) : (
                                <Text>등록된 전화번호가 없습니다.</Text>
                            )}

                            <Pressable
                                accessibilityRole="button"
                                onPress={() =>
                                    openLink(
                                        "https://map.kakao.com/link/to/" +
                                            encodeURIComponent(selected.name) +
                                            "," +
                                            selected.latitude +
                                            "," +
                                            selected.longitude,
                                    )
                                }>
                                <Text style={{ color: "#148E8B" }}>길찾기</Text>
                            </Pressable>
                        </View>
                    ) : (
                        <Text style={{ color: "#607783" }}>
                            지도에서 병원 핀을 선택해 주세요.
                        </Text>
                    )}

                    <Text style={{ color: "#BA4438" }}>
                        응급 상황에는 119에 연락하세요.
                    </Text>

                    <Text style={{ color: "#607783" }}>
                        방문 전 병원에 진료 시간과 분만 가능 여부를 확인해 주세요.
                    </Text>
                </ScrollView>
            </View>
            <BottomNavigation />
        </SafeAreaView>
    );
}
