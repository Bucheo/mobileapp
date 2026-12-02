import { Image } from 'expo-image';
import { useState, type ReactNode } from 'react';
import { View } from 'react-native';

import type { PostMedia } from '@/types/community/community.type';

/** 크기를 알 수 없는 사진(색상 자리표시 등)의 가로:세로 비율 */
const FALLBACK_RATIO = 4 / 3;

/** 사진을 화면 너비에 맞추고 원본 비율 그대로, 잘리지 않게 보여줍니다. */
export default function PostImage({ media, children }: { media: PostMedia; children?: ReactNode }) {
    const [loadedRatio, setLoadedRatio] = useState<number>();
    const ratio = media.width && media.height ? media.width / media.height : (loadedRatio ?? FALLBACK_RATIO);

    return (
        <View
            className="w-full overflow-hidden rounded-[15px] bg-thumb"
            style={[{ aspectRatio: ratio }, media.color ? { backgroundColor: media.color } : null]}
        >
            {media.uri && (
                <Image
                    source={{ uri: media.uri }}
                    contentFit="contain"
                    onLoad={({ source }) => {
                        if (source.width && source.height) setLoadedRatio(source.width / source.height);
                    }}
                    style={{ width: '100%', height: '100%' }}
                />
            )}
            {children}
        </View>
    );
}
