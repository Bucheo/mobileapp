import { CouponDTO } from "@/types/shop/coupon.type";
import { apiFetch } from "./client";

// 내 쿠폰 목록 (서버에는 쿠폰을 받는 API 가 없어 조회만 합니다)
export const getCoupons = () => apiFetch<CouponDTO[]>("/babyshop/coupons");
