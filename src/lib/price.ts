import { CouponTypeEnum } from '@/enums/shop/coupon.enum';
import { CartItemDTO, PriceSummary } from '@/types/shop/cart.type';

// 배송비 기준 (백엔드 shop_config.py 와 같은 값)
export const FREE_SHIPPING_PRICE = 30000; // 이 금액 이상이면 무료 배송
export const SHIPPING_FEE = 3000; // 배송비 금액

// 적립 (1%)
const POINT_RATE = 0.01; // 적립률

// 상품 금액
const sumItems = (items: CartItemDTO[], getPrice: (item: CartItemDTO) => number) =>
    items.reduce((sum, item) => sum + getPrice(item) * item.quantity, 0);

// 할인 전 가격
const getOriginalPrice = ({ product }: CartItemDTO) => product.originalPrice ?? product.price;

// 판매가
const getSalePrice = ({ product }: CartItemDTO) => product.price;

// 배송비
const getShippingFee = (saleTotal: number) => (saleTotal === 0 || saleTotal >= FREE_SHIPPING_PRICE ? 0 : SHIPPING_FEE);

// 쿠폰 할인액: 상품 금액보다 많이 깎이지 않습니다. (백엔드 calc_coupon_discount 와 같은 계산)
export const calcCouponDiscount = (type: CouponTypeEnum, value: number, productTotal: number) =>
    Math.min(type === CouponTypeEnum.FIXED ? value : Math.floor((productTotal * value) / 100), productTotal);

// 최종 결제금액
export const calcPriceSummary = (items: CartItemDTO[], couponDiscount = 0): PriceSummary => {
    const productTotal = sumItems(items, getOriginalPrice); // 총 상품 금액
    const saleTotal = sumItems(items, getSalePrice); // 할인 후 상품 금액
    const productDiscount = productTotal - saleTotal; // 상품 할인 금액
    const shippingFee = getShippingFee(saleTotal);

    // 쿠폰이 상품 금액보다 커도 0원 아래로 내려가지 않게 합니다.
    const total = Math.max(saleTotal - couponDiscount, 0) + shippingFee; // 최종 결제 금액

    return {
        productTotal,
        productDiscount,
        couponDiscount,
        shippingFee,
        total,
        expectedPoint: Math.floor(total * POINT_RATE), // 예상 적립금
    };
};
