import { Feather, Ionicons } from '@expo/vector-icons';
import { Text, View } from 'react-native';

import { DAILY_QUOTE } from '@/constants/protected/community/feed';
import { colors } from '@/styles/tokens';

import IconButton from './IconButton';

/** 상세·작성 화면 상단의 닫을 수 있는 응원 배너 */
export default function EncouragementBanner({ onClose }: { onClose: () => void }) {
    return (
        <View className="min-h-[50px] flex-row items-center bg-quote py-[7px] pl-[16px] pr-[13px]">
            <Ionicons name="sunny" size={17} color={colors.sun} />
            <Text className="ml-[11px] mr-[8px] flex-1 font-pretendard text-[12px] leading-[18px] text-quote-text">
                {DAILY_QUOTE.lead} <Text className="font-pretendard-bold">{DAILY_QUOTE.cheer}</Text>
            </Text>
            <IconButton label="응원 배너 닫기" onPress={onClose} className="h-[28px] w-[28px]">
                <Feather name="x" size={17} color={colors.faint} />
            </IconButton>
        </View>
    );
}
