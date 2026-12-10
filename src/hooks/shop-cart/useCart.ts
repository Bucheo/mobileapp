import { addCartItem, getCartItems, removeCartItems, updateCartQuantity } from '@/api/shop/cart.api';
import { calcPriceSummary } from '@/lib/price';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';

// 장바구니 목록과 선택·수량·삭제 (선택은 "해제한 것"만 기억해, 새로 담은 상품은 자동으로 선택됩니다)
export function useCart(couponDiscount = 0) {
    const queryClient = useQueryClient();
    const { data: items = [], isLoading, isError, refetch } = useQuery({
        queryKey: ['cart'],
        queryFn: getCartItems,
    });
    const [uncheckedIds, setUncheckedIds] = useState<number[]>([]);
    const checkedItems = items.filter(({ id }) => !uncheckedIds.includes(id));
    const isAllChecked = items.length > 0 && checkedItems.length === items.length;

    const toggleItem = (id: number) => {
        setUncheckedIds((prev) => (prev.includes(id) ? prev.filter((value) => value !== id) : [...prev, id]));
    };
    const toggleAll = () => {
        setUncheckedIds(isAllChecked ? items.map(({ id }) => id) : []);
    };
    const refreshCart = () => queryClient.invalidateQueries({ queryKey: ['cart'] });

    const quantityMutation = useMutation({ mutationFn: updateCartQuantity, onSuccess: refreshCart });
    const removeMutation = useMutation({ mutationFn: removeCartItems, onSuccess: refreshCart });

    const changeQuantity = (cartItemId: number, quantity: number) => {
        if (quantity < 1) return;
        quantityMutation.mutate({ cartItemId, quantity });
    };
    const removeItems = (ids: number[]) => {
        if (ids.length > 0) removeMutation.mutate(ids);
    };

    return {
        items, isLoading, isError, refetch, checkedItems, isAllChecked,
        isBusy: quantityMutation.isPending || removeMutation.isPending,
        toggleItem, toggleAll, changeQuantity, removeItems,
        summary: calcPriceSummary(checkedItems, couponDiscount),
    };
}

// 장바구니 담기
export function useAddCart() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: addCartItem,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["cart"] });
        },
        onError: (error: Error) => {
            console.error(error.message);
        },
    });
}
