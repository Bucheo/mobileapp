import { getCoupons } from "@/api/shop/coupon.api";
import { useQuery } from "@tanstack/react-query";

// 내 쿠폰 목록
export function useCoupons() {
    return useQuery({
        queryFn: getCoupons,
        queryKey: ["coupons"],
    });
}
