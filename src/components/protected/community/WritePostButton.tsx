import { Feather } from '@expo/vector-icons';
import { Pressable } from 'react-native';

import { openWrite } from '@/lib/protected/community/navigation';

export default function WritePostButton() {
    return (
        <Pressable
            accessibilityRole="button"
            accessibilityLabel="글쓰기"
            onPress={openWrite}
            className="h-[54px] w-[54px] items-center justify-center rounded-full bg-brand active:opacity-80"
            style={{ boxShadow: '0 4px 10px rgba(19, 205, 166, 0.28)' }}
        >
            <Feather name="plus" size={24} color="#FFFFFF" />
        </Pressable>
    );
}
