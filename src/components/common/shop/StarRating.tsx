import { Ionicons } from "@expo/vector-icons";
import { View } from "react-native";

interface StarRatingProps {
    rating: number;   // 0 ~ 5 (소수는 반올림해 채웁니다)
    size?: number;
    color?: string;
}

// 별 5개 (평점만큼 채움)
export default function StarRating({ rating, size = 14, color = "#D9A441" }: StarRatingProps) {
    const filled = Math.round(rating);

    return (
        <View accessibilityLabel={`별점 ${rating.toFixed(1)}점`} className="flex-row gap-[2px]">
            {[1, 2, 3, 4, 5].map((n) => <Ionicons key={n} name={n <= filled ? "star" : "star-outline"} size={size} color={color} />)}
        </View>
    );
}
