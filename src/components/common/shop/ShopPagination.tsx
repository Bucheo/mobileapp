import { cn } from "@/lib/utils";
import { Ionicons } from "@expo/vector-icons";
import { Pressable, Text, View } from "react-native";

interface ShopPaginationProps {
    page: number;        // 지금 쪽 (1부터)
    totalPages: number;
    onChange: (page: number) => void;
}

// ‹ 1 2 3 4 5 › 쪽 번호 (한 번에 5개)
export default function ShopPagination({ page, totalPages, onChange }: ShopPaginationProps) {
    if (totalPages <= 1) return null;
    const start = Math.max(1, Math.min(page - 2, totalPages - 4));
    const pages = Array.from({ length: Math.min(5, totalPages) }, (_, i) => start + i);

    return (
        <View accessibilityRole="toolbar" className="mt-[24px] flex-row items-center justify-center gap-[10px]">
            <Pressable accessibilityRole="button" accessibilityLabel="이전 쪽" disabled={page <= 1} hitSlop={6} onPress={() => onChange(page - 1)} className={cn("h-[32px] w-[32px] items-center justify-center", page <= 1 && "opacity-30")}><Ionicons name="chevron-back" size={14} color="#6C7479" /></Pressable>
            {pages.map((n) => (
                <Pressable key={n} accessibilityRole="button" accessibilityLabel={`${n}쪽`} accessibilityState={{ selected: n === page }} onPress={() => onChange(n)} className={cn("h-[32px] w-[32px] items-center justify-center rounded-full", n === page && "bg-brand")}>
                    <Text className={cn("font-pretendard text-[12px]", n === page ? "font-pretendard-bold text-white" : "text-muted")}>{n}</Text>
                </Pressable>
            ))}
            <Pressable accessibilityRole="button" accessibilityLabel="다음 쪽" disabled={page >= totalPages} hitSlop={6} onPress={() => onChange(page + 1)} className={cn("h-[32px] w-[32px] items-center justify-center", page >= totalPages && "opacity-30")}><Ionicons name="chevron-forward" size={14} color="#6C7479" /></Pressable>
        </View>
    );
}
