import { OrderStatusEnum, PaymentMethodEnum, PaymentStatusEnum, ReturnTypeEnum } from "@/enums/shop/order.enum";

// 주문 상품 한 줄
export interface OrderItemDTO {
    id: number; // 리뷰 작성에 쓰는 orderItemId
    productId: number;
    name: string;
    imageUrl: string | null;
    option: string;
    quantity: number;
    price: number;
    reviewed: boolean; // 이미 리뷰를 썼는지
}

export interface OrderDTO {
    id: number;
    orderNumber: string;
    orderStatus: OrderStatusEnum;
    paymentStatus: PaymentStatusEnum;
    paymentMethod: PaymentMethodEnum | null;
    productPrice: number;
    shippingFee: number;
    couponDiscount: number;
    finalPrice: number;
    recipientName: string;
    recipientPhone: string;
    shippingAddress: string;
    shippingRequest: string | null;
    createdAt: string;
    paidAt: string | null;
    shippedAt: string | null;
    deliveredAt: string | null;
    cancelledAt: string | null;
    items: OrderItemDTO[];
}

// 주문 요청 (가격은 서버가 정합니다)
export interface CreateOrderDTO {
    items: { productId: number; quantity: number; option: string }[];
    recipientName: string;
    recipientPhone: string;
    shippingAddress: string;
    shippingRequest?: string;
    userCouponId?: number;
}

// 교환·반품 신청
export interface CreateReturnDTO {
    type: ReturnTypeEnum;
    reason: string;
}

// 배송지
export interface AddressDTO {
    id: number;
    recipientName: string;
    recipientPhone: string;
    shippingAddress: string;
    isDefault: boolean;
}
