import { useEffect, useMemo, useRef, useState } from "react";
import { Text, View } from "react-native";
import { WebView } from "react-native-webview";

import { createKakaoMapHtml } from "@/lib/facilities/kakaoMapHtml";
import { colors } from "@/styles/tokens";
import type { MapFacility } from "@/types/facilities/facilities.type";

interface KakaoMapProps {
    facilities: MapFacility[];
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
    onSelect,
    onInteractionChange,
}: KakaoMapProps) {
    const webViewRef = useRef<WebView<object>>(null);
    const [ready, setReady] = useState(false);

    const jsKey = process.env.EXPO_PUBLIC_KAKAO_MAP_JS_KEY;

    // 병원 목록이나 선택 상태가 바뀌어도 HTML은 유지합니다.
    const source = useMemo(
        () => ({
            html: jsKey ? createKakaoMapHtml(jsKey) : "",
        }),
        [jsKey]
    );

    useEffect(() => {
        if (!ready) return;

        const data = JSON.stringify(facilities);

        webViewRef.current?.injectJavaScript(`
            window.setFacilities(${data});
            true;
        `);
    }, [facilities, ready]);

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
                }}
            >
                <Text style={{ color: colors.body }}>카카오 JavaScript 키를 설정해 주세요.</Text>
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
            onTouchCancelCapture={() => onInteractionChange?.(false)}
        >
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
                    onInteractionChange?.(false);
                }}
                onMessage={(event) => {
                    try {
                        const message: MapMessage = JSON.parse(
                            event.nativeEvent.data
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
                    } catch {
                        console.warn("지도 메시지를 읽지 못했습니다.");
                    }
                }}
                onError={(event) => {
                    onInteractionChange?.(false);
                    console.warn(
                        "[지도 WebView 오류]",
                        event.nativeEvent.description
                    );
                }}
            />
        </View>
    );
}