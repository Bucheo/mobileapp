import { isShopVideo, toShopImageSource } from "@/lib/shop/shopImage";
import { Image } from "expo-image";
import { useVideoPlayer, VideoView } from "expo-video";
import { useState } from "react";
import { View } from "react-native";

// 상세 설명 영상: 소리 없이 반복 재생합니다.
function DetailVideo({ source }: { source: number | { uri: string } }) {
    const player = useVideoPlayer(typeof source === "number" ? source : source.uri, (instance) => {
        instance.loop = true;
        instance.muted = true;
        instance.play();
    });

    return (
        <View className="aspect-square w-full overflow-hidden rounded-[22px] bg-[#F5F1EB]">
            <VideoView player={player} contentFit="contain" nativeControls={false} style={{ width: "100%", height: "100%" }} />
        </View>
    );
}

// 상세 설명 사진 한 장 (비율을 읽기 전에는 정사각형으로 자리를 잡습니다)
function DetailPhoto({ source }: { source: number | { uri: string } }) {
    const [ratio, setRatio] = useState(1);

    return (
        <View className="w-full overflow-hidden rounded-[22px] bg-[#F5F1EB]" style={{ aspectRatio: ratio }}>
            <Image
                source={source}
                accessibilityLabel="상품 상세 이미지"
                contentFit="cover"
                onLoad={({ source: { width, height } }) => height > 0 && setRatio(width / height)}
                style={{ width: "100%", height: "100%" }}
            />
        </View>
    );
}

// 상품 상세 설명 한 칸 (사진 또는 영상)
export default function DetailImage({ uri }: { uri: string }) {
    const source = toShopImageSource(uri);

    if (!source) return null;
    return isShopVideo(uri) ? <DetailVideo source={source} /> : <DetailPhoto source={source} />;
}
