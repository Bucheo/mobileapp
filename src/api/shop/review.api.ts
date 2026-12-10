import { CreateReviewDTO, InquiryDTO, ReviewListDTO } from "@/types/shop/review.type";
import { PageDTO } from "@/types/shop/page.type";
import { apiFetch, toQuery } from "./client";

// 상품 리뷰 (요약 + 한 쪽 분량의 리뷰)
export const getReviews = (productId: number, offset = 0, limit = 5) =>
    apiFetch<ReviewListDTO>(`/babyshop/products/${productId}/reviews${toQuery({ offset, limit })}`);

// 리뷰 작성
export const createReview = (request: CreateReviewDTO) =>
    apiFetch<void>("/babyshop/reviews", { method: "POST", body: JSON.stringify(request) });

// 상품 문의 목록
export const getInquiries = (productId: number, offset = 0, limit = 5) =>
    apiFetch<PageDTO<InquiryDTO>>(`/babyshop/products/${productId}/inquiries${toQuery({ offset, limit })}`);
