import { ActivityIndicator, View } from 'react-native';

import { colors } from '@/styles/tokens';

export default function Loading() {
    return (
        <View accessibilityLabel="불러오는 중" className="items-center justify-center py-[48px]">
            <ActivityIndicator color={colors['brand-deep']} />
        </View>
    );
}
