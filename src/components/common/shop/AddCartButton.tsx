import { ButtonSizeEnum, ButtonVariantEnum } from "@/enums/shop/common.enum";
import { useAddCart } from "@/hooks/shop-cart/useCart";
import { Alert } from "react-native";
import Button from "./Button";

interface AddCartButtonProps {
    productId: number;
    className?: string;
}

export default function AddCartButton({ productId, className }: AddCartButtonProps) {
    const addCartMutation = useAddCart();

    return (
        <Button
            size={ButtonSizeEnum.SMALL}
            variant={ButtonVariantEnum.LINE}
            fullWidth
            disabled={addCartMutation.isPending}
            onPress={() => addCartMutation.mutate({ productId, quantity: 1 }, { onSuccess: () => Alert.alert("장바구니", "장바구니에 담았어요") })}
            className={className}
        >
            + 장바구니 담기
        </Button>
    );
}
