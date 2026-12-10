import { cn } from "@/lib/utils";
import { Ionicons } from "@expo/vector-icons";
import { Pressable, Text, View } from "react-native";

interface QuantityStepperProps {
    value: number;
    onChange: (value: number) => void;
    min?: number;
    max?: number; // 서버 한도: 상품당 99개
    disabled?: boolean;
    className?: string;
}

// 수량 − 1 + 조절
export default function QuantityStepper({ value, onChange, min = 1, max = 99, disabled = false, className }: QuantityStepperProps) {
    const button = (label: string, icon: "remove" | "add", next: number, blocked: boolean) => (
        <Pressable accessibilityRole="button" accessibilityLabel={label} disabled={disabled || blocked} hitSlop={6} onPress={() => onChange(next)} className={cn("h-full w-[36px] items-center justify-center", (disabled || blocked) && "opacity-30")}>
            <Ionicons name={icon} size={16} color="#6C7479" />
        </Pressable>
    );

    return (
        <View className={cn("h-[40px] flex-row items-center rounded-[12px] border border-outline bg-surface", className)}>
            {button("수량 줄이기", "remove", value - 1, value <= min)}
            <Text accessibilityLabel={`수량 ${value}개`} className="min-w-[32px] text-center text-[14px] font-pretendard-bold text-ink">{value}</Text>
            {button("수량 늘리기", "add", value + 1, value >= max)}
        </View>
    );
}
