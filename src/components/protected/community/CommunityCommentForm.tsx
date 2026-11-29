import { Feather } from '@expo/vector-icons';
import { useState } from 'react';
import { Pressable, Text, TextInput, View } from 'react-native';

import { cn } from '@/lib/utils';
import { colors } from '@/styles/tokens';

import IconButton from './IconButton';

interface CommunityCommentFormProps {
    onSubmit: (body: string) => void;
    onClose: () => void;
}

export default function CommunityCommentForm({ onSubmit, onClose }: CommunityCommentFormProps) {
    const [text, setText] = useState('');
    const canSubmit = text.trim().length > 0;

    const submit = () => {
        if (canSubmit) onSubmit(text.trim());
    };

    return (
        <View className="min-h-[58px] flex-row items-center gap-[8px] border-t border-line px-[12px] py-[8px]">
            <IconButton label="댓글 입력 닫기" onPress={onClose}>
                <Feather name="x" size={18} color={colors.muted} />
            </IconButton>
            <TextInput
                autoFocus
                value={text}
                onChangeText={setText}
                onSubmitEditing={submit}
                returnKeyType="send"
                accessibilityLabel="댓글 내용"
                placeholder="따뜻한 응원을 남겨주세요"
                placeholderTextColor={colors.placeholder}
                className="h-[40px] min-w-0 flex-1 rounded-full bg-field px-[14px] py-0 font-pretendard text-[13px] text-ink outline-none"
            />
            <Pressable
                accessibilityRole="button"
                accessibilityState={{ disabled: !canSubmit }}
                disabled={!canSubmit}
                onPress={submit}
                className="px-[6px] py-[10px]"
            >
                <Text className={cn('font-pretendard-bold text-[14px]', canSubmit ? 'text-brand-deep' : 'text-disabled')}>
                    등록
                </Text>
            </Pressable>
        </View>
    );
}
