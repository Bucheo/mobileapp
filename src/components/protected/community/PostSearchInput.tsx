import { Feather } from '@expo/vector-icons';
import { useRef } from 'react';
import { Pressable, TextInput, View, type TextInputInstance } from 'react-native';

import { colors } from '@/styles/tokens';

interface PostSearchInputProps {
    value: string;
    onChange: (value: string) => void;
    onSubmit: () => void;
    onClear: () => void;
}

export default function PostSearchInput({ value, onChange, onSubmit, onClear }: PostSearchInputProps) {
    const inputRef = useRef<TextInputInstance>(null);

    return (
        <View className="h-[43px] flex-1 flex-row items-center rounded-full bg-field pl-[18px] pr-[10px]">
            <TextInput
                ref={inputRef}
                value={value}
                onChangeText={onChange}
                onSubmitEditing={onSubmit}
                returnKeyType="search"
                accessibilityLabel="검색어"
                placeholder="알고 싶은 주제나 글을 검색해보세요"
                placeholderTextColor={colors.placeholder}
                className="h-full min-w-0 flex-1 p-0 font-pretendard text-[13px] text-ink outline-none"
            />
            <Pressable
                accessibilityRole="button"
                accessibilityLabel="검색어 지우기"
                hitSlop={10}
                onPress={() => {
                    onClear();
                    inputRef.current?.focus();
                }}
                className="ml-[8px] h-[22px] w-[22px] items-center justify-center rounded-full bg-disabled"
            >
                <Feather name="x" size={12} color="#FFFFFF" />
            </Pressable>
        </View>
    );
}
