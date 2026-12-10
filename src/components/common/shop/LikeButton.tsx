import { useToggleLike } from "@/hooks/shop-cart/useLike"
import { cn } from "@/lib/utils"
import { colors } from "@/styles/tokens"
import { Ionicons } from "@expo/vector-icons"
import { Pressable } from "react-native"

const LIKED_RED = "#FF3B4E";

interface LikeButtonProps {
    productId: number;
    isLiked: boolean;
    size?: number;
    className?: string
}

export default function LikeButton({ productId, isLiked, size = 18, className }: LikeButtonProps) {
    const likeMutation = useToggleLike();
    // 응답을 기다리는 동안에는 바뀔 모양을 먼저 보여 줍니다.
    const liked = likeMutation.isPending ? !isLiked : isLiked;

    return (
        <Pressable
            accessibilityRole="button"
            accessibilityLabel={liked ? "좋아요 취소" : "좋아요"}
            accessibilityState={{ selected: liked, disabled: likeMutation.isPending }}
            disabled={likeMutation.isPending}
            onPress={() => likeMutation.mutate({ productId, isLiked })}
            hitSlop={8}
            className={cn("items-center justify-center", className)}
        >
            {/* 좋아요면 채워진 빨간 하트, 아니면 회색 빈 하트 */}
            <Ionicons
                name={liked ? "heart" : "heart-outline"}
                size={size}
                color={liked ? LIKED_RED : colors.muted}
            />
        </Pressable>
    )
}
