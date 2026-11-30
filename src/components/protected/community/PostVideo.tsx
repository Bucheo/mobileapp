import { Feather } from '@expo/vector-icons';
import { useEvent } from 'expo';
import { useVideoPlayer, VideoView } from 'expo-video';
import type { ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { colors } from '@/styles/tokens';
import type { PostMedia } from '@/types/community/community.type';

/** 크기를 알 수 없는 동영상의 가로:세로 비율 */
const FALLBACK_RATIO = 16 / 9;

function Player({ uri }: { uri: string }) {
    const player = useVideoPlayer(uri);
    const { status, error } = useEvent(player, 'statusChange', { status: player.status });

    return (
        <>
            <VideoView
                player={player}
                nativeControls
                contentFit="contain"
                fullscreenOptions={{ enable: true }}
                // 웹(iOS Safari)에서 누르자마자 전체 화면이 되지 않게 합니다.
                playsInline
                // Android 는 첫 장면 신호가 올 때까지 영상을 투명하게 숨깁니다.
                // 신호가 오지 않으면 빈 화면으로 남으므로 항상 보이게 합니다.
                useExoShutter
                style={StyleSheet.absoluteFill}
            />
            {status === 'error' && (
                <View className="absolute inset-x-0 top-1/2 items-center px-[16px]">
                    <Text className="rounded-[8px] bg-black/70 px-[10px] py-[6px] text-center font-pretendard text-[12px] text-white">
                        동영상을 재생할 수 없어요.{error?.message ? `\n${error.message}` : ''}
                    </Text>
                </View>
            )}
        </>
    );
}

/** 동영상을 화면 너비에 맞추고 원본 비율 그대로 재생합니다. */
export default function PostVideo({ media, children }: { media: PostMedia; children?: ReactNode }) {
    const ratio = media.width && media.height ? media.width / media.height : FALLBACK_RATIO;

    return (
        <View
            className="w-full items-center justify-center overflow-hidden rounded-[15px] bg-thumb"
            style={{ aspectRatio: ratio }}
        >
            {media.uri ? <Player uri={media.uri} /> : <Feather name="video" size={28} color={colors.muted} />}
            {children}
        </View>
    );
}
