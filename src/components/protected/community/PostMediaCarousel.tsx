import { Feather } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { useState } from 'react';
import { ScrollView, View } from 'react-native';

import { colors } from '@/styles/tokens';
import type { PostMedia } from '@/types/community/community.type';

export default function PostMediaCarousel({ media }: { media: PostMedia[] }) {
    const [width, setWidth] = useState(360);
    // 다음 장이 살짝 보이는 너비 (360 화면에서 273)
    const itemWidth = media.length > 1 ? Math.min(width * 0.758, 420) : width - 32;

    return (
        <View onLayout={(event) => setWidth(event.nativeEvent.layout.width)}>
            <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={{ gap: 9, paddingHorizontal: 16 }}
            >
                {media.map((item) => (
                    <View
                        key={item.id}
                        className="items-center justify-center overflow-hidden rounded-[15px] bg-thumb"
                        style={[
                            { width: itemWidth, height: Math.min((itemWidth * 183) / 273, 320) },
                            item.color ? { backgroundColor: item.color } : null,
                        ]}
                    >
                        {item.type === 'video' ? (
                            <Feather name="video" size={28} color={colors.muted} />
                        ) : (
                            item.uri && (
                                <Image
                                    source={{ uri: item.uri }}
                                    contentFit="cover"
                                    style={{ width: '100%', height: '100%' }}
                                />
                            )
                        )}
                    </View>
                ))}
            </ScrollView>
        </View>
    );
}
