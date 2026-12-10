import { addLike, getLikeProducts, removeLike } from "@/api/shop/like.api";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

// 좋아요한 상품 목록
export function useLikedProducts() {
    return useQuery({
        queryFn: getLikeProducts,
        queryKey: ["likes"],
    });
}

// 좋아요 켜기/끄기: 지금 상태(isLiked)에 따라 서버에 추가 또는 삭제를 요청합니다.
export function useToggleLike() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ productId, isLiked }: { productId: number; isLiked: boolean }) =>
            isLiked ? removeLike(productId) : addLike(productId),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["likes"] });
            queryClient.invalidateQueries({ queryKey: ["products"] });
            queryClient.invalidateQueries({ queryKey: ["product"] });
        },
        onError: (error: Error) => {
            console.error(error.message);
        },
    });
}
