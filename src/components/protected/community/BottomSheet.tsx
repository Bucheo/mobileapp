import type { ReactNode } from 'react';
import { KeyboardAvoidingView, Modal, Platform, Pressable, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { layout } from '@/styles/tokens';

interface BottomSheetProps {
    visible: boolean;
    title: string;
    onClose: () => void;
    children: ReactNode;
}

export default function BottomSheet({ visible, title, onClose, children }: BottomSheetProps) {
    const insets = useSafeAreaInsets();

    return (
        <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
            <KeyboardAvoidingView behavior={Platform.OS === 'web' ? undefined : 'padding'} style={{ flex: 1 }}>
                <View className="flex-1 items-center justify-end bg-scrim">
                    <Pressable accessibilityLabel="닫기" className="w-full flex-1" onPress={onClose} />
                    <View
                        className="w-full rounded-t-[22px] bg-white px-[18px]"
                        style={{ maxWidth: layout.maxWidth, paddingBottom: 33 + insets.bottom }}
                    >
                        <View className="mt-[11px] h-[5px] w-[40px] self-center rounded-full bg-handle" />
                        <Text className="mb-[16px] mt-[22px] font-pretendard-bold text-[17px] leading-[22px] text-ink">
                            {title}
                        </Text>
                        {children}
                    </View>
                </View>
            </KeyboardAvoidingView>
        </Modal>
    );
}
