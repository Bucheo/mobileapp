import { AddressDTO, CreateOrderDTO, CreateReturnDTO, OrderDTO } from "@/types/shop/order.type";
import { apiFetch } from "./client";

// 주문 만들기 (결제 승인은 별도 단계입니다)
export const createOrder = (request: CreateOrderDTO) =>
    apiFetch<OrderDTO>("/babyshop/orders", { method: "POST", body: JSON.stringify(request) });

// 내 주문 목록 / 주문 한 건
export const getOrders = () => apiFetch<OrderDTO[]>("/babyshop/orders");
export const getOrder = (orderId: number) => apiFetch<OrderDTO>(`/babyshop/orders/${orderId}`);

// 교환·반품 신청
export const createReturn = (orderId: number, request: CreateReturnDTO) =>
    apiFetch<unknown>(`/babyshop/orders/${orderId}/returns`, { method: "POST", body: JSON.stringify(request) });

// 내 배송지 목록
export const getAddresses = () => apiFetch<AddressDTO[]>("/babyshop/addresses");
