import { useEffect, useMemo, useRef, useState } from "react";
import { Text, View } from "react-native";
import { WebView } from "react-native-webview";

import { createKakaoMapHtml } from "@/lib/facilities/kakaoMapHtml";
import { colors } from "@/styles/tokens";
import type { MapFacility } from "@/types/facilities/facilities.type";

import useMapLocation from "@/hooks/facilities/useMapLocation";
import MapControls from "./MapControls";

interface KakaoMapProps {
    facilities: MapFacility[];
    selectedId: number | null;
    onSelect: (id: number | null) => void;
    onInteractionChange?: (interacting: boolean) => void;
}

interface MapMessage {
    type?: string;
    id?: number;
    message?: string;
}

export default function KakaoMap({
    facilities,
    selectedId,
    onSelect,
    onInteractionChange,
}: KakaoMapProps) {
    const webViewRef = useRef<WebView<object>>(null);
    const [ready, setReady] = useState(false);

    const centerOnNextPosition = useRef(true);

    const {
        position,
        locating,
        error: locationError,
        refresh: refreshLocation,
    } = useMapLocation(true);

    const jsKey = process.env.EXPO_PUBLIC_KAKAO_MAP_JS_KEY;

    // 병원 목록이나 선택 상태가 바뀌어도 HTML은 유지합니다.
    const source = useMemo(
        () => ({
            html: jsKey ? createKakaoMapHtml(jsKey) : "",
        }),
        [jsKey],
    );

    useEffect(() => {
        if (!ready) return;

        const data = JSON.stringify(facilities);

        webViewRef.current?.injectJavaScript(`
            window.setFacilities(${data});
            true;
        `);
    }, [facilities, ready]);

    useEffect(() => {
        if (!ready) return;

        webViewRef.current?.injectJavaScript(
            `window.setSelectedFacility(${JSON.stringify(selectedId)}); true;`,
        );
    }, [ready, selectedId]);

    useEffect(() => {
        if (!ready || !position) return;

        const center = centerOnNextPosition.current;

        webViewRef.current?.injectJavaScript(`
        window.updateMyLocation(
            ${position.latitude},
            ${position.longitude},
            ${center}
        );
        true;
    `);

        centerOnNextPosition.current = false;
    }, [position, ready]);

    function zoom(direction: -1 | 1) {
        if (!ready) return;

        webViewRef.current?.injectJavaScript(`
        window.zoomMap(${direction});
        true;
    `);
    }

    function locate() {
    if (!ready || !position) return;

    onSelect(null);

    webViewRef.current?.injectJavaScript(`
        window.updateMyLocation(
            ${position.latitude},
            ${position.longitude},
            true
        );
        true;
    `);
}

    // 화면이 바뀌거나 지도가 사라질 때 스크롤 잠금이 남지 않게 합니다.
    useEffect(() => {
        return () => onInteractionChange?.(false);
    }, [onInteractionChange]);

    if (!jsKey) {
        return (
            <View
                style={{
                    flex: 1,
                    alignItems: "center",
                    justifyContent: "center",
                }}>
                <Text style={{ color: colors.body }}>
                    카카오 JavaScript 키를 설정해 주세요.
                </Text>
            </View>
        );
    }

    return (
        <View
            style={{ flex: 1 }}
            onTouchStartCapture={() => onInteractionChange?.(true)}
            onTouchEndCapture={(event) =>
                onInteractionChange?.(event.nativeEvent.touches.length > 0)
            }
            onTouchCancelCapture={() => onInteractionChange?.(false)}>
            <WebView<object>
                ref={webViewRef}
                style={{ flex: 1, backgroundColor: colors.surface }}
                originWhitelist={["*"]}
                source={source}
                javaScriptEnabled
                domStorageEnabled
                scrollEnabled={false}
                nestedScrollEnabled
                onLoadStart={() => {
                    setReady(false);
                    centerOnNextPosition.current = true;
                    onInteractionChange?.(false);
                }}
                onMessage={(event) => {
                    try {
                        const message: MapMessage = JSON.parse(
                            event.nativeEvent.data,
                        );

                        if (message.type === "ready") {
                            setReady(true);
                        }

                        if (
                            message.type === "select" &&
                            typeof message.id === "number"
                        ) {
                            onSelect(message.id);
                        }

                        if (message.type === "deselect") {
                            onSelect(null);
                        }

                        if (message.type === "error") {
                            onInteractionChange?.(false);
                            console.warn("[카카오 지도]", message.message);
                        }

                        if (message.type === "map-drag") {
                            // 위치를 기다리던 중 사용자가 지도를 직접 움직였다면
                            // 나중에 위치를 받아도 지도를 강제로 이동시키지 않습니다.
                            centerOnNextPosition.current = false;
                        }
                    } catch {
                        console.warn("지도 메시지를 읽지 못했습니다.");
                    }
                }}
                onError={(event) => {
                    onInteractionChange?.(false);
                    console.warn(
                        "[지도 WebView 오류]",
                        event.nativeEvent.description,
                    );
                }}
            />
            <MapControls
                ready={ready}
                locating={locating}
                onLocate={locate}
                onZoomIn={() => zoom(-1)}
                onZoomOut={() => zoom(1)}
            />

            {locationError && (
                <View
                    pointerEvents="none"
                    className="absolute left-3 right-[68px] top-3 rounded-xl border border-line-strong bg-surface p-3">
                    <Text className="font-pretendard text-[11px] leading-4 text-body">
                        {locationError}
                    </Text>
                </View>
            )}
        </View>
    );
}
