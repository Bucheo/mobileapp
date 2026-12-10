import { InquiryStatusEnum } from "@/enums/shop/product.enum";
import { PageDTO } from "@/types/shop/page.type";

export interface ReviewDTO {
    id: number;
    author: string;
    rating: number;
    title: string;
    content: string;
    option: string;
    photos: string[];
    createdAt: string;
    isMine: boolean;
}

export interface ReviewSummaryDTO {
    average: number;
    totalCount: number;
    distribution: Record<number, number>; // 별점별 개수 (5점 → 1점)
}

export interface ReviewListDTO {
    summary: ReviewSummaryDTO;
    reviews: PageDTO<ReviewDTO>;
}

export interface CreateReviewDTO {
    orderItemId: number;
    rating: number;
    title: string;
    content: string;
    photos: string[];
}

// 상품 문의
export interface InquiryDTO {
    id: number;
    author: string;
    type: string;
    title: string;
    question: string;
    answer: string | null;
    status: InquiryStatusEnum;
    photos: string[];
    isSecret: boolean;
    isMine: boolean;
    createdAt: string;
}
