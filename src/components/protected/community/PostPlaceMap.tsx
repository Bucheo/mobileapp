import { useMemo, useState } from 'react';
import { Text, View } from 'react-native';
import { WebView } from 'react-native-webview';

import { cn } from '@/lib/utils';
import {
    createPlaceMapHtml,
    getKakaoMapJsKey,
    KAKAO_WEBVIEW_BASE_URL,
    type KakaoPlaceMessage,
} from '@/lib/protected/community/kakaoPlaceHtml';

interface PostPlaceMapProps {
    name: string;
    latitude: number;
    longitude: number;
    className?: string;
}

type Status = 'loading' | 'ready' | 'failed';

/** 선택한 장소를 지도 정중앙에 핀과 함께 보여 줍니다. 글쓰기 미리보기와 상세 화면이 같이 씁니다. */
export default function PostPlaceMap({ name, latitude, longitude, className }: PostPlaceMapProps) {
    const jsKey = getKakaoMapJsKey();
    const [status, setStatus] = useState<Status>('loading');
    const html = useMemo(
        () => (jsKey ? createPlaceMapHtml(jsKey, { name, latitude, longitude }) : ''),
        [jsKey, name, latitude, longitude],
    );

    return (
        <View
            accessible
            accessibilityLabel={`${name} 지도`}
            className={cn('h-[180px] overflow-hidden rounded-[13px] bg-field', className)}
        >
            {jsKey && (
                <WebView
                    // 장소가 바뀌면 새 문서로 다시 그립니다.
                    key={html}
                    style={{ flex: 1, backgroundColor: 'transparent' }}
                    originWhitelist={['*']}
                    source={{ html, baseUrl: KAKAO_WEBVIEW_BASE_URL }}
                    javaScriptEnabled
                    scrollEnabled={false}
                    onLoadStart={() => setStatus('loading')}
                    onMessage={(event) => {
                        const message = JSON.parse(event.nativeEvent.data) as KakaoPlaceMessage;
                        if (message.type === 'ready') setStatus('ready');
                        if (message.type === 'error') setStatus('failed');
                    }}
                    onError={() => setStatus('failed')}
                />
            )}
            {(!jsKey || status !== 'ready') && (
                <View pointerEvents="none" className="absolute inset-0 items-center justify-center bg-field">
                    <Text className="font-pretendard text-[13px] text-muted">
                        {!jsKey || status === 'failed' ? '지도를 불러오지 못했습니다.' : '지도를 불러오고 있습니다.'}
                    </Text>
                </View>
            )}
        </View>
    );
}
