import { useEffect, useMemo, useRef, useState } from "react";
import { Text, View } from "react-native";
import { WebView } from "react-native-webview";

import { createKakaoMapHtml } from "@/lib/facilities/kakaoMapHtml";
import type { MapFacility } from "@/types/facilities/facilities.type";

interface KakaoMapProps {
    facilities: MapFacility[];
    onSelect: (id: number) => void;
}

interface MapMessage {
    type?: string;
    id?: number;
    message?: string;
}

export default function KakaoMap({
    facilities,
    onSelect,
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

    if (!jsKey) {
        return (
            <View
                style={{
                    flex: 1,
                    alignItems: "center",
                    justifyContent: "center",
                }}
            >
                <Text>카카오 JavaScript 키를 설정해 주세요.</Text>
            </View>
        );
    }

    return (
        <WebView<object>
            ref={webViewRef}
            style={{ flex: 1, backgroundColor: "#DDE8EB" }}
            originWhitelist={["*"]}
            source={source}
            javaScriptEnabled
            domStorageEnabled
            scrollEnabled={false}
            onLoadStart={() => setReady(false)}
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

                    if (message.type === "error") {
                        console.warn("[카카오 지도]", message.message);
                    }
                } catch {
                    console.warn("지도 메시지를 읽지 못했습니다.");
                }
            }}
            onError={(event) => {
                console.warn(
                    "[지도 WebView 오류]",
                    event.nativeEvent.description
                );
            }}
        />
    );
}