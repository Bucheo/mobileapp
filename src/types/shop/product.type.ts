import { CategoryEnum } from "@/enums/shop/category.enum";
import { ProductSortEnum } from "@/enums/shop/product.enum";
import { LabelValue } from "@/types/common/common.type";

export interface PopularProductDTO {
    id: number;
    name: string;
    price: number;
    rank: number;
    discountRate: number;
    thumbnailUrl: string | null;
}

// 상품 한 개 (목록·카드). 백엔드 ProductDTO 와 같습니다.
export interface ProductDTO {
    id: number;
    name: string;
    price: number;
    description: string | null;
    imageUrl: string | null;
    category: string;
    seller: string;
    externalUrl: string | null;

    discountRate: number; // 할인율
    originalPrice: number | null; // 할인 전 가격
    rating: number; // 평점
    reviewCount: number; // 리뷰 수
    isFreeShipping: boolean; // 무료 배송 여부
    isLiked: boolean; // 좋아요 여부
}

// 목록 조회 조건
export interface ProductListDTO {
    category?: CategoryEnum; // ALL 은 보내지 않습니다.
    sort?: ProductSortEnum;
    keyword?: string;
    offset?: number;
    limit?: number;
}

// 상세 옵션 (예: 크림 아이보리)
export interface ProductOptionDTO {
    id: number;
    name: string;
    colorCode: string | null;
    imageUrl: string | null;
}

// 상세 소개
export interface ProductFeatureDTO {
    title: string;
    description: string;
}

// 상품 상세 (상품 정보 + 갤러리·상세 이미지·옵션·특징·정보표)
export interface ProductDetailDTO extends ProductDTO {
    images: string[];
    detailImages: string[];
    options: ProductOptionDTO[];
    features: ProductFeatureDTO[];
    point: number; // 적립금
    info: LabelValue[]; // 상품 정보
    inquiryCount: number;
}
