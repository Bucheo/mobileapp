import { cn } from "@/lib/utils";
import { Text, View } from "react-native";

interface BadgeProps {
    children: React.ReactNode;
    tone?: "mint" | "soft" | "white";
    className?: string;     // 배지 상자(배경, 크기, 모서리)
    textClassName?: string; // 글자 (React Native 는 글자 스타일이 상자에서 이어지지 않아 따로 받습니다)
}

// 배경색
const TONE = {
    mint: "bg-brand",
    soft: "bg-mint",
    white: "bg-white",
}

// 글자색
const TONE_TEXT = {
    mint: "text-white",
    soft: "text-brand-deep",
    white: "text-brand-deep",
}

export default function Badge({ children, tone = "soft", className, textClassName }: BadgeProps) {
    return (
        <View className={cn("h-[24px] flex-row items-center justify-center self-start rounded-full px-[10px]", TONE[tone], className)}>
            <Text className={cn("text-[10px] font-pretendard-bold", TONE_TEXT[tone], textClassName)}>{children}</Text>
        </View>
    );
}
