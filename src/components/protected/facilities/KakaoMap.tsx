import { Text, View } from "react-native";
import { WebView } from "react-native-webview";

import { createKakaoMapHtml } from "@/lib/facilities/kakaoMapHtml";

export default function KakaoMap() {
    const jsKey = process.env.EXPO_PUBLIC_KAKAO_MAP_JS_KEY;

    if (!jsKey) {
        return (
            <View
                style={{
                    flex: 1,
                    alignItems: "center",
                    justifyContent: "center",
                    padding: 20,
                }}
            >
                <Text>카카오 JavaScript 키를 설정해 주세요.</Text>
            </View>
        );
    }

    return (
        <WebView
            style={{ flex: 1, backgroundColor: "#DDE8EB" }}
            originWhitelist={["*"]}
            source={{
                html: createKakaoMapHtml(jsKey),
            }}
            javaScriptEnabled
            domStorageEnabled
            scrollEnabled={false}
            onMessage={(event) => {
                console.log("[카카오 지도]", event.nativeEvent.data);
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