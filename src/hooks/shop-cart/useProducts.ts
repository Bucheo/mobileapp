import { getProduct, getProducts } from "@/api/shop/product.api";
import { getInquiries, getReviews } from "@/api/shop/review.api";
import { ProductListDTO } from "@/types/shop/product.type";
import { useInfiniteQuery, useQuery } from "@tanstack/react-query";

// 상품 한 쪽 (홈의 추천·베스트처럼 개수가 정해진 목록)
export function useProducts(params: ProductListDTO, enabled = true) {
    return useQuery({
        queryKey: ["products", params],
        queryFn: () => getProducts(params),
        enabled,
    });
}

// 상품 목록을 "더 보기"로 이어 붙입니다. (한 번에 pageSize 개씩)
export function useInfiniteProducts(params: Omit<ProductListDTO, "offset" | "limit">, pageSize = 8) {
    return useInfiniteQuery({
        queryKey: ["products", "infinite", params, pageSize],
        queryFn: ({ pageParam }) => getProducts({ ...params, offset: pageParam, limit: pageSize }),
        initialPageParam: 0,
        getNextPageParam: (last) => (last.offset + last.limit < last.total_count ? last.offset + last.limit : undefined),
    });
}

// 상품 상세
export function useProduct(productId: number) {
    return useQuery({
        queryKey: ["product", productId],
        queryFn: () => getProduct(productId),
        enabled: Number.isFinite(productId) && productId > 0,
    });
}

// 상품 리뷰 (page 는 1부터)
export function useReviews(productId: number, page: number, size = 3) {
    return useQuery({
        queryKey: ["reviews", productId, page, size],
        queryFn: () => getReviews(productId, (page - 1) * size, size),
        enabled: Number.isFinite(productId) && productId > 0,
    });
}

// 상품 문의 (page 는 1부터)
export function useInquiries(productId: number, page: number, size = 3) {
    return useQuery({
        queryKey: ["inquiries", productId, page, size],
        queryFn: () => getInquiries(productId, (page - 1) * size, size),
        enabled: Number.isFinite(productId) && productId > 0,
    });
}
