import { findLocalProduct } from "@/lib/shop/shopCatalog";
import { getLocalLikeIds, setLocalLike } from "@/lib/shop/shopLocalLikes";
import { ProductDTO } from "@/types/shop/product.type";
import { apiFetch } from "./client";
import { withLocalFallback } from "./fallback";

// 좋아요(찜)한 상품. 서버 주소는 wishlist 입니다.
export const getLikeProducts = () =>
    withLocalFallback(apiFetch<ProductDTO[]>("/babyshop/wishlist"), async () =>
        (await getLocalLikeIds()).flatMap((id) => {
            const product = findLocalProduct(id);
            return product ? [{ ...product, isLiked: true }] : [];
        }));

// 좋아요 추가 / 취소
const changeLike = (productId: number, liked: boolean) =>
    withLocalFallback(
        apiFetch<void>(`/babyshop/wishlist/${productId}`, { method: liked ? "POST" : "DELETE" }).then(() => true),
        () => setLocalLike(productId, liked),
    );

export const addLike = (productId: number) => changeLike(productId, true);
export const removeLike = (productId: number) => changeLike(productId, false);
