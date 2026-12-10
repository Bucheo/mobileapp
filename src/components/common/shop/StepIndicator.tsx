import { ORDER_STEP_LABEL, OrderStepEnum } from "@/enums/shop/order.enum";
import { cn } from "@/lib/utils";
import { Ionicons } from "@expo/vector-icons";
import { Text, View } from "react-native";

// 장바구니 → 주문서 → 주문 완료 진행 표시
export default function StepIndicator({ current }: { current: OrderStepEnum }) {
    const steps = [OrderStepEnum.CART, OrderStepEnum.FORM, OrderStepEnum.COMPLETE];

    return (
        <View accessibilityLabel={`${steps.length}단계 중 ${current}단계`} className="flex-row items-center justify-between rounded-[16px] bg-[#F3F7F6] px-[16px] py-[12px]">
            {steps.map((step, index) => {
                const active = step === current;
                return (
                    <View key={step} className="flex-row items-center gap-[6px]">
                        <View className={cn("h-[24px] w-[24px] items-center justify-center rounded-full", active ? "bg-brand" : "bg-[#E1E6E4]")}>
                            <Text className={cn("text-[10px] font-pretendard-bold", active ? "text-white" : "text-muted")}>{String(step).padStart(2, "0")}</Text>
                        </View>
                        <Text className={cn("font-pretendard text-[11px]", active ? "font-pretendard-bold text-ink" : "text-muted")}>{ORDER_STEP_LABEL[step]}</Text>
                        {index < steps.length - 1 && <Ionicons name="chevron-forward" size={12} color="#B8C0BD" style={{ marginLeft: 6 }} />}
                    </View>
                );
            })}
        </View>
    );
}
