import { cn } from "@/lib/utils";
import { Ionicons } from "@expo/vector-icons";
import { Pressable } from "react-native";

interface CheckBoxProps {
    checked: boolean;
    onChange: () => void;
    label: string;       // 스크린 리더용 이름
    className?: string;
}

// 민트 체크박스
export default function CheckBox({ checked, onChange, label, className }: CheckBoxProps) {
    return (
        <Pressable accessibilityRole="checkbox" accessibilityLabel={label} accessibilityState={{ checked }} hitSlop={8} onPress={onChange} className={cn("h-[22px] w-[22px] items-center justify-center rounded-[6px]", checked ? "bg-brand" : "border border-outline bg-surface", className)}>
            {checked && <Ionicons name="checkmark" size={15} color="#FFFFFF" />}
        </Pressable>
    );
}
