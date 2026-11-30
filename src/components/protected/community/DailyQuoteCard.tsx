import { Text, View } from 'react-native';

import { DAILY_QUOTE } from '@/constants/protected/community/feed';

export default function DailyQuoteCard() {
    return (
        <View className="mx-[16px] rounded-[14px] bg-quote px-[14px] pb-[14px] pt-[15px]">
            <Text className="font-pretendard-bold text-[13px] leading-[18px] text-quote-title">☀️ 오늘의 한마디</Text>
            <Text className="mt-[9px] font-pretendard text-[12px] leading-[18px] text-quote-text">
                {DAILY_QUOTE.lead}
                {'\n'}
                {DAILY_QUOTE.cheer} 💛
            </Text>
        </View>
    );
}
