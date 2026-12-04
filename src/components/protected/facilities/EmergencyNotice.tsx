import { Ionicons } from '@expo/vector-icons';
import { Text, View } from 'react-native';

import { colors } from '@/styles/tokens';

export default function EmergencyNotice() {
    return (
        <View className="flex-row items-center gap-2 rounded-xl bg-[#FFF1EF] px-4 py-3">
            <Ionicons name="call" size={16} color={colors.danger} />
            <Text className="flex-1 font-pretendard-semibold text-[14px] text-danger">
                응급 상황에는 119에 연락하세요
            </Text>
        </View>
    );
}
