import { Pressable, Text, View } from 'react-native';

import { cn } from '@/lib/utils';

interface FormHeaderProps {
    submitLabel: string;
    canSubmit: boolean;
    onCancel: () => void;
    onSubmit: () => void;
    className?: string;
}

/** "취소 / 등록" 형태의 작성 화면 헤더 */
export default function FormHeader({ submitLabel, canSubmit, onCancel, onSubmit, className }: FormHeaderProps) {
    return (
        <View className={cn('h-[51px] flex-row items-center justify-between border-b border-line px-[7px]', className)}>
            <Pressable accessibilityRole="button" onPress={onCancel} className="px-[9px] py-[10px]">
                <Text className="font-pretendard text-[15px] text-muted">취소</Text>
            </Pressable>
            <Pressable
                accessibilityRole="button"
                accessibilityState={{ disabled: !canSubmit }}
                disabled={!canSubmit}
                onPress={onSubmit}
                className="px-[8px] py-[10px]"
            >
                <Text
                    className={cn('font-pretendard-bold text-[15px]', canSubmit ? 'text-brand-deep' : 'text-disabled')}
                >
                    {submitLabel}
                </Text>
            </Pressable>
        </View>
    );
}
