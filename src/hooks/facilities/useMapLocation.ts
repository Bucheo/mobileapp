import * as Location from "expo-location";
import { useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";

interface MapPosition {
    latitude: number;
    longitude: number;
}

export default function useMapLocation(enabled: boolean) {
    const [position, setPosition] = useState<MapPosition | null>(null);
    const [locating, setLocating] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [requestId, setRequestId] = useState(0);

    const refresh = useCallback(() => {
        setRequestId((value) => value + 1);
    }, []);

    useFocusEffect(
        useCallback(() => {
            if (!enabled) return;

            let active = true;
            let subscription: Location.LocationSubscription | undefined;
            let timeout: ReturnType<typeof setTimeout> | undefined;

            function fail(message: string) {
                if (!active) return;

                clearTimeout(timeout);
                setLocating(false);
                setError(message);
            }

            async function start() {
                setPosition(null);
                setLocating(true);
                setError(null);

                try {
                    const permission =
                        await Location.requestForegroundPermissionsAsync();

                    if (!active) return;

                    if (permission.status !== "granted") {
                        fail(
                            permission.canAskAgain
                                ? "위치 권한이 없어 강남역 기준으로 표시합니다."
                                : "내 위치를 보려면 기기 설정에서 위치 접근을 허용해 주세요."
                        );
                        return;
                    }

                    const servicesEnabled =
                        await Location.hasServicesEnabledAsync();

                    if (!active) return;

                    if (!servicesEnabled) {
                        fail("위치 서비스가 꺼져 있어 강남역 기준으로 표시합니다.");
                        return;
                    }

                    timeout = setTimeout(() => {
                        fail("위치를 확인하지 못했습니다. 내 위치 버튼으로 다시 시도해 주세요.");
                    }, 15000);

                    const watcher = await Location.watchPositionAsync(
                        {
                            accuracy: Location.Accuracy.Balanced,
                            distanceInterval: 20,
                            // Android의 최소 갱신 간격입니다.
                            timeInterval: 5000,
                        },
                        (location) => {
                            if (!active) return;

                            clearTimeout(timeout);
                            setLocating(false);
                            setError(null);

                            setPosition({
                                latitude: location.coords.latitude,
                                longitude: location.coords.longitude,
                            });
                        },
                        () => {
                            fail("위치 갱신에 실패했습니다. 다시 시도해 주세요.");
                        }
                    );

                    // 구독 생성 중 화면을 떠났다면 즉시 해제합니다.
                    if (!active) {
                        watcher.remove();
                    } else {
                        subscription = watcher;
                    }
                } catch {
                    fail("위치를 확인하지 못했습니다. 다시 시도해 주세요.");
                }
            }

            void start();

            return () => {
                active = false;
                clearTimeout(timeout);
                subscription?.remove();
            };
        }, [enabled, requestId])
    );

    return { position, locating, error, refresh };
}