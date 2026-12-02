import { router } from 'expo-router';
import { Pressable, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { colors } from '@/styles/tokens';

export default function HomeScreen() {
    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: colors.surface }}>
            <View className="flex-1 justify-center gap-4 px-6">
                <Text className="mb-4 font-pretendard-bold text-2xl text-ink">
                    NESTEP
                </Text>

                <Pressable
                    accessibilityRole="button"
                    onPress={() => router.push('/community')}
                    className="rounded-2xl bg-brand p-5 active:opacity-70"
                >
                    <Text className="font-pretendard-bold text-base text-white">
                        커뮤니티
                    </Text>
                </Pressable>

                <Pressable
                    accessibilityRole="button"
                    onPress={() => router.push('/facilities')}
                    className="rounded-2xl border border-brand bg-surface p-5 active:opacity-70"
                >
                    <Text className="font-pretendard-bold text-base text-brand">
                        지도 · 주변 의료기관
                    </Text>
                </Pressable>
            </View>
        </SafeAreaView>
    );
}
