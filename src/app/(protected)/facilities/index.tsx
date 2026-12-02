import KakaoMap from "@/components/protected/facilities/KakaoMap";
import { ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function FacilitiesScreen() {
    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: "#F4F7F8" }}>
            <ScrollView contentContainerStyle={{ padding: 20, gap: 20 }}>
                <View>
                    <Text>아무튼 헤더임, 주변 의료기관</Text>
                </View>

                <View
                    style={{
                        height: 350,
                        backgroundColor: "#DDE8EB",
                        borderRadius: 16,
                        overflow: "hidden",
                    }}>
                    <KakaoMap />
                </View>

                <View>
                    <Text>아무튼 설명임</Text>
                </View>

                <View>
                    <Text>응급 상황에는 119에 연락하세요.</Text>
                </View>

                <View>
                    <Text>아무튼 이미지임</Text>
                </View>

                <View>
                    <Text>아무튼 하단 바임</Text>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}
