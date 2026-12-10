// 쿠폰 화면 탭
export enum CouponTabEnum {
    AVAILABLE = "AVAILABLE",    // 쿠폰 받기
    MINE = "MINE",              // 내 쿠폰
}

export const COUPON_TAB_LABEL: Record<CouponTabEnum, string> = {
    [CouponTabEnum.AVAILABLE]: "쿠폰받기",
    [CouponTabEnum.MINE]: "내 쿠폰",
}

// 쿠폰 할인 방식 (백엔드 CouponTypeEnum)
export enum CouponTypeEnum {
    FIXED = "FIXED",     // 정액 (원)
    PERCENT = "PERCENT", // 정률 (%)
}
