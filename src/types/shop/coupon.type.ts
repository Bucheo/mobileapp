import { CouponTypeEnum } from "@/enums/shop/coupon.enum";

// 내 쿠폰 (id 는 회원이 가진 쿠폰의 id 이며, 주문할 때 userCouponId 로 보냅니다)
export interface CouponDTO {
    id: number;
    name: string;
    type: CouponTypeEnum;
    value: number; // FIXED 는 원, PERCENT 는 %
    minPrice: number; // 최소 주문 금액
    expiresAt: string | null;
    used: boolean;
}
