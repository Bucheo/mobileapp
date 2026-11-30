import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Pressable, Text, View } from 'react-native';

import { colors } from '@/styles/tokens';

interface ProductRankItemProps {
    rank: number;
    name: string;
    rising: boolean;
    onPress: () => void;
}

export default function ProductRankItem({ rank, name, rising, onPress }: ProductRankItemProps) {
    return (
        <Pressable accessibilityRole="button" onPress={onPress} className="h-[39px] flex-row items-center">
            <Text className="w-[24px] font-pretendard-bold text-[15px] text-ink">{rank}</Text>
            <Text numberOfLines={1} className="flex-1 font-pretendard text-[13px] text-body">
                {name}
            </Text>
            {rising && (
                <View accessibilityLabel="순위 상승" className="mr-[1px]">
                    <MaterialCommunityIcons name="triangle" size={10} color={colors.like} />
                </View>
            )}
        </Pressable>
    );
}
