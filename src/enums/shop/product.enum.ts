// 상품 목록 정렬 (백엔드 babyshop_enum.ProductSortEnum 과 같은 값)
export enum ProductSortEnum {
    POPULAR = "POPULAR", // 인기순
    LATEST = "LATEST", // 최신순
    PRICE_LOW = "PRICE_LOW", // 낮은 가격순
    PRICE_HIGH = "PRICE_HIGH", // 높은 가격순
}

export const PRODUCT_SORT_LABEL: Record<ProductSortEnum, string> = {
    [ProductSortEnum.POPULAR]: "인기순",
    [ProductSortEnum.LATEST]: "최신순",
    [ProductSortEnum.PRICE_LOW]: "낮은 가격순",
    [ProductSortEnum.PRICE_HIGH]: "높은 가격순",
};

// 상품 문의 답변 상태 (백엔드 babyshop_enum.InquiryStatusEnum)
export enum InquiryStatusEnum {
    WAITING = "WAITING",
    ANSWERED = "ANSWERED",
}

export const INQUIRY_STATUS_LABEL: Record<InquiryStatusEnum, string> = {
    [InquiryStatusEnum.WAITING]: "답변 대기",
    [InquiryStatusEnum.ANSWERED]: "답변 완료",
};
