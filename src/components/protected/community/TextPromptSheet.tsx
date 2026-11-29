import { useState } from 'react';
import { Pressable, Text, TextInput, View } from 'react-native';

import { cn } from '@/lib/utils';
import { colors } from '@/styles/tokens';

import BottomSheet from './BottomSheet';

interface TextPromptSheetProps {
    title: string;
    placeholder: string;
    initialValue?: string;
    onSubmit: (value: string) => void;
    onClose: () => void;
}

/** 링크, 장소처럼 한 줄을 입력받는 시트. 열 때마다 새로 마운트해서 사용합니다. */
export default function TextPromptSheet({ title, placeholder, initialValue = '', onSubmit, onClose }: TextPromptSheetProps) {
    const [value, setValue] = useState(initialValue);
    const canSubmit = value.trim().length > 0;

    const submit = () => {
        if (!canSubmit) return;
        onSubmit(value.trim());
        onClose();
    };

    return (
        <BottomSheet visible title={title} onClose={onClose}>
            <View className="gap-[10px]">
                <TextInput
                    autoFocus
                    value={value}
                    onChangeText={setValue}
                    onSubmitEditing={submit}
                    autoCapitalize="none"
                    accessibilityLabel={title}
                    placeholder={placeholder}
                    placeholderTextColor={colors.placeholder}
                    className="h-[54px] rounded-[13px] border border-outline px-[18px] py-0 font-pretendard text-[14px] text-ink outline-none"
                />
                <Pressable
                    accessibilityRole="button"
                    accessibilityState={{ disabled: !canSubmit }}
                    disabled={!canSubmit}
                    onPress={submit}
                    className={cn('h-[48px] items-center justify-center rounded-full', canSubmit ? 'bg-brand' : 'bg-switch')}
                >
                    <Text className="font-pretendard-bold text-[14px] text-white">추가</Text>
                </Pressable>
            </View>
        </BottomSheet>
    );
}
