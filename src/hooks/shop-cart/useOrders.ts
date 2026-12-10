import { createReturn, createOrder, getAddresses, getOrder, getOrders } from "@/api/shop/order.api";
import { createReview } from "@/api/shop/review.api";
import { CreateReturnDTO } from "@/types/shop/order.type";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

// 내 주문 목록
export function useOrders() {
    return useQuery({ queryKey: ["orders"], queryFn: getOrders });
}

// 주문 한 건
export function useOrder(orderId: number) {
    return useQuery({
        queryKey: ["order", orderId],
        queryFn: () => getOrder(orderId),
        enabled: Number.isFinite(orderId) && orderId > 0,
    });
}

// 내 배송지 목록
export function useAddresses() {
    return useQuery({ queryKey: ["addresses"], queryFn: getAddresses });
}

// 주문 만들기
export function useCreateOrder() {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: createOrder,
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ["orders"] }),
    });
}

// 교환·반품 신청
export function useCreateReturn(orderId: number) {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (request: CreateReturnDTO) => createReturn(orderId, request),
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ["orders"] }),
    });
}

// 리뷰 작성 (끝나면 주문 내역의 "리뷰 작성" 표시와 상품 리뷰를 새로 읽습니다)
export function useCreateReview() {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: createReview,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["orders"] });
            queryClient.invalidateQueries({ queryKey: ["reviews"] });
            queryClient.invalidateQueries({ queryKey: ["product"] });
        },
    });
}
