import { Feather } from '@expo/vector-icons';
import { useState } from 'react';
import { Modal, Pressable, ScrollView, Text, TextInput, View } from 'react-native';

import { MAX_POLL_OPTIONS } from '@/constants/protected/community/feed';
import { colors } from '@/styles/tokens';
import type { Poll } from '@/types/community/community.type';

import CommunityLayout from './CommunityLayout';
import FormHeader from './FormHeader';
import ToggleSwitch from './ToggleSwitch';

interface PollEditorProps {
    initialPoll?: Poll;
    onSubmit: (poll: Poll) => void;
    onClose: () => void;
    /** 항목 수 제한. 기본은 MAX_POLL_OPTIONS 입니다. */
    maxOptions?: number;
}

const MIN_OPTIONS = 2;

/** 투표 만들기 전체 화면. 열 때마다 새로 마운트해서 사용합니다. */
export default function PollEditor({ initialPoll, onSubmit, onClose, maxOptions = MAX_POLL_OPTIONS }: PollEditorProps) {
    const [options, setOptions] = useState<string[]>(initialPoll?.options ?? ['', '']);
    const [multiple, setMultiple] = useState(initialPoll?.multiple ?? false);
    const filled = options.map((option) => option.trim()).filter(Boolean);
    const canAdd = options.length < maxOptions;

    return (
        <Modal visible animationType="slide" onRequestClose={onClose}>
            <CommunityLayout>
                <FormHeader
                    submitLabel="추가"
                    canSubmit={filled.length >= MIN_OPTIONS}
                    onCancel={onClose}
                    onSubmit={() => {
                        // 서버 글의 투표 질문은 이 화면에서 바꾸지 않으므로 그대로 둡니다.
                        onSubmit({ question: initialPoll?.question, options: filled, multiple });
                        onClose();
                    }}
                />
                <ScrollView
                    keyboardShouldPersistTaps="handled"
                    contentContainerStyle={{ paddingHorizontal: 22, paddingTop: 26, paddingBottom: 24 }}
                >
                    <View className="gap-[11px]">
                        {options.map((option, index) => (
                            // 항목은 뒤에만 추가·삭제되므로 순번을 key 로 사용합니다.
                            <TextInput
                                key={index}
                                value={option}
                                onChangeText={(text) =>
                                    setOptions((current) => current.map((item, i) => (i === index ? text : item)))
                                }
                                accessibilityLabel={`투표 항목 ${index + 1}`}
                                placeholder="항목을 작성해주세요"
                                placeholderTextColor={colors.placeholder}
                                className="h-[54px] rounded-[14px] border border-outline px-[18px] py-0 font-pretendard text-[14px] text-ink outline-none"
                            />
                        ))}
                        {canAdd && (
                            <Pressable
                                accessibilityRole="button"
                                onPress={() => setOptions((current) => [...current, ''])}
                                className="-mt-[1px] h-[54px] flex-row items-center justify-center gap-[9px] rounded-[14px] border border-outline active:bg-thumb"
                            >
                                <Feather name="plus" size={14} color={colors.body} />
                                <Text className="font-pretendard-medium text-[15px] text-ink">항목 추가</Text>
                            </Pressable>
                        )}
                    </View>
                    <View className="mt-[24px] flex-row items-center justify-between">
                        <Text className="pt-[4px] font-pretendard-bold text-[16px] text-ink">중복 선택</Text>
                        <ToggleSwitch label="중복 선택" value={multiple} onChange={setMultiple} />
                    </View>
                </ScrollView>
            </CommunityLayout>
        </Modal>
    );
}
