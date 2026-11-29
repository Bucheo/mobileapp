import { Text, View } from 'react-native';

export default function CommentCountBubble({ count }: { count: number }) {
    return (
        <View accessibilityLabel={`댓글 ${count}개`} className="h-[36px] w-[36px]">
            <View className="h-[29px] items-center justify-center rounded-[7px] border border-outline">
                <Text className="font-pretendard text-[13px] text-muted">{count}</Text>
            </View>
            {/* 말풍선 꼬리 */}
            <View className="absolute left-[13px] top-[23px] h-[10px] w-[10px] rotate-45 border-b border-r border-outline bg-white" />
        </View>
    );
}
