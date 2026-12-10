import { ProductDTO } from '@/types/shop/product.type';

// 장바구니
export interface CartItemDTO {
    id: number;
    product: ProductDTO;
    quantity: number;
    option: string;
}

// 장바구니 담기
export interface AddCartItemDTO {
    productId: number;
    quantity: number;
    option?: string;
}

// 장바구니 수량 변경
export interface UpdateCartQuantityDTO {
    cartItemId: number;
    quantity: number;
}

// 결제금액 요약
export interface PriceSummary {
    productTotal: number; // 상품 총액 (할인 전)
    productDiscount: number; // 상품 할인액
    couponDiscount: number; // 쿠폰 할인액
    shippingFee: number; // 배송비
    total: number; // 결제 예정 금액
    expectedPoint: number; // 적립 예정 금액
}
