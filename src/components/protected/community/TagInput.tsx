import { useState } from 'react';
import { Pressable, ScrollView, Text, TextInput } from 'react-native';

import { MAX_TAGS } from '@/constants/protected/community/feed';
import { colors } from '@/styles/tokens';

interface TagInputProps {
    tags: string[];
    text: string;
    onChangeText: (text: string) => void;
    onChangeTags: (tags: string[]) => void;
    /** 사진이 없는 기본 상태의 높이 */
    tall?: boolean;
}

/** "#임신 28주, 함께해요" 처럼 쉼표·#·완료 키로 태그를 확정합니다. 태그 안의 띄어쓰기는 허용합니다. */
export function mergeTags(tags: string[], raw: string): string[] {
    const added = raw
        .split(/[#,\n]/)
        .map((tag) => tag.trim())
        .filter(Boolean);
    return [...new Set([...tags, ...added])].slice(0, MAX_TAGS);
}

export default function TagInput({ tags, text, onChangeText, onChangeTags, tall }: TagInputProps) {
    const [focused, setFocused] = useState(false);

    const commit = (raw: string) => {
        onChangeTags(mergeTags(tags, raw));
        onChangeText('');
    };

    const handleChange = (next: string) => {
        // 구분 문자를 입력하면 바로 태그로 만듭니다. 맨 앞의 # 은 그대로 둡니다.
        if (/.[#,]$/.test(next)) commit(next);
        else onChangeText(next);
    };

    const showInput = tags.length < MAX_TAGS;

    return (
        <ScrollView
            horizontal
            keyboardShouldPersistTaps="handled"
            showsHorizontalScrollIndicator={false}
            style={{ height: tall ? 54 : 50, flexGrow: 0, flexShrink: 0 }}
            className="border-t border-line"
            contentContainerStyle={{ flexGrow: 1, alignItems: 'center', paddingHorizontal: 16, gap: 7 }}
        >
            {tags.map((tag) => (
                <Pressable
                    key={tag}
                    accessibilityRole="button"
                    accessibilityLabel={`태그 ${tag} 삭제`}
                    onPress={() => onChangeTags(tags.filter((item) => item !== tag))}
                >
                    <Text className="font-pretendard-bold text-[14px] text-brand-deep">#{tag}</Text>
                </Pressable>
            ))}
            {showInput && (
                <TextInput
                    value={text}
                    onChangeText={handleChange}
                    onFocus={() => setFocused(true)}
                    onBlur={() => {
                        setFocused(false);
                        if (text.trim()) commit(text);
                    }}
                    onSubmitEditing={() => commit(text)}
                    submitBehavior="submit"
                    accessibilityLabel="태그 입력"
                    placeholder={tags.length === 0 ? `#태그를 입력해주세요 (최대 ${MAX_TAGS}개)` : focused ? '#태그' : ''}
                    placeholderTextColor={colors.placeholder}
                    className="h-full min-w-[80px] flex-1 p-0 font-pretendard text-[14px] text-ink outline-none"
                />
            )}
        </ScrollView>
    );
}
