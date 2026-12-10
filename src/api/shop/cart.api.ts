import { AddCartItemDTO, CartItemDTO, UpdateCartQuantityDTO } from '@/types/shop/cart.type';
import { apiFetch } from './client';

// 장바구니 목록
export const getCartItems = () => apiFetch<CartItemDTO[]>("/babyshop/cart");

// 장바구니 담기
export const addCartItem = (request: AddCartItemDTO) =>
    apiFetch<void>("/babyshop/cart", { method: "POST", body: JSON.stringify(request) });

// 수량 변경
export const updateCartQuantity = ({ cartItemId, quantity }: UpdateCartQuantityDTO) =>
    apiFetch<void>(`/babyshop/cart/${cartItemId}`, { method: "PATCH", body: JSON.stringify({ quantity }) });

// 삭제: 서버는 상품 한 개씩 지우므로 선택한 만큼 요청합니다.
export const removeCartItems = async (cartItemIds: number[]) => {
    await Promise.all(cartItemIds.map((id) => apiFetch<void>(`/babyshop/cart/${id}`, { method: "DELETE" })));
};
