import { useEffect } from 'react';
import { Text, View } from 'react-native';
import { create } from 'zustand';

interface ToastState {
    message: string | null;
    /** 같은 문구를 다시 띄워도 타이머가 새로 시작되도록 하는 값 */
    sequence: number;
}

const useToastStore = create<ToastState>()(() => ({ message: null, sequence: 0 }));

export function showToast(message: string) {
    useToastStore.setState((state) => ({ message, sequence: state.sequence + 1 }));
}

export const showComingSoon = () => showToast('준비 중인 화면이에요.');

export default function Toast() {
    const message = useToastStore((state) => state.message);
    const sequence = useToastStore((state) => state.sequence);

    useEffect(() => {
        if (!message) return;
        const timer = setTimeout(() => useToastStore.setState({ message: null }), 2000);
        return () => clearTimeout(timer);
    }, [message, sequence]);

    if (!message) return null;

    return (
        <View pointerEvents="none" className="absolute inset-x-0 bottom-[96px] items-center px-[24px]">
            <View className="rounded-full bg-ink px-[18px] py-[10px]">
                <Text accessibilityLiveRegion="polite" className="font-pretendard-medium text-[13px] text-white">
                    {message}
                </Text>
            </View>
        </View>
    );
}
