// 주문 진행 (장바구니-> 주문서 -> 주문 완료)
export enum OrderStepEnum {
    CART = 1,
    FORM = 2, 
    COMPLETE = 3,
}

export const ORDER_STEP_LABEL: Record<OrderStepEnum, string> = {
    [OrderStepEnum.CART]: "장바구니", 
    [OrderStepEnum.FORM]: "주문서 작성", 
    [OrderStepEnum.COMPLETE]: "주문 완료", 
}

// 주문 상태 
export enum OrderStatusEnum {
    PLACED = "PLACED", // 주문 접수 
    UNSHIPPED = "UNSHIPPED", // 상품 준비중 
    ONDELIVERY = "ONDELIVERY", // 배송중 
    COMPLETE = "COMPLETE" // 배송완료 
};

export const ORDER_STATUS_LABEL: Record<OrderStatusEnum, string> = {
    [OrderStatusEnum.PLACED]: "주문 접수",
    [OrderStatusEnum.UNSHIPPED]: "상품 준비 중",
    [OrderStatusEnum.ONDELIVERY]: "배송 중",
    [OrderStatusEnum.COMPLETE]: "배송 완료",
};

// 결제 상태 
export enum PaymentStatusEnum {
    PENDING = "PENDING",
    PAID = "PAID",
    FAILED = "FAILED",
    REFUNDED = "REFUNDED"
}

export const PAYMENT_STATUS_LABEL: Record<PaymentStatusEnum, string> = {
    [PaymentStatusEnum.PENDING]: "결제 대기",
    [PaymentStatusEnum.PAID] : "결제 완료",
    [PaymentStatusEnum.FAILED] : "결제 실패",
    [PaymentStatusEnum.REFUNDED] : "환불완료",
}

// 주문 내역 조회 기간 
export enum OrderPeriodEnum {
    ONE_MONTH = 1,
    THREE_MONTHS = 3,
    SIX_MONTHS = 6,
    ONE_YEAR = 12,
}

export const ORDER_PERIOD_LABEL: Record<OrderPeriodEnum, string> = {
    [OrderPeriodEnum.ONE_MONTH]: "1개월",
    [OrderPeriodEnum.THREE_MONTHS]: "3개월",
    [OrderPeriodEnum.SIX_MONTHS]: "6개월",
    [OrderPeriodEnum.ONE_YEAR]: "1년"
}


//결제 수단 
export enum PaymentMethodEnum {
    CARD= "CARD",
    EASY_PAY= "EASY_PAY",
    BANK_TRANSFER = "BANK_TRANSFER",
    VIRTUAL_ACCOUNT = "VIRTUAL_ACCOUNT"
}

export const PAYMENT_METHOD_LABEL: Record<PaymentMethodEnum, string> = {
    [PaymentMethodEnum.CARD]: "카드",
    [PaymentMethodEnum.EASY_PAY]: "간편결제",
    [PaymentMethodEnum.BANK_TRANSFER]: "계좌이체",
    [PaymentMethodEnum.VIRTUAL_ACCOUNT]: "무통장입금",

}

// 교환·반품 구분 (백엔드 ReturnTypeEnum)
export enum ReturnTypeEnum {
    EXCHANGE = "EXCHANGE", // 교환
    RETURN = "RETURN",     // 반품
}

export const RETURN_TYPE_LABEL: Record<ReturnTypeEnum, string> = {
    [ReturnTypeEnum.EXCHANGE]: "교환",
    [ReturnTypeEnum.RETURN]: "반품",
}
