import { Linking } from 'react-native';

/** 카카오 지도 WebView 공통 설정. 커뮤니티 장소 첨부와 주변 의료기관 지도가 같이 씁니다. */

export const getKakaoMapJsKey = () => process.env.EXPO_PUBLIC_KAKAO_MAP_JS_KEY?.trim();

/**
 * WebView 문서의 출처(origin). 카카오 JS SDK 는 등록된 도메인에서만 동작하므로
 * baseUrl 없이 HTML 을 띄우면 출처가 없어 SDK 로딩이 거부됩니다.
 * 이 값은 카카오 개발자 콘솔 > 앱 > 플랫폼 > Web 사이트 도메인에 등록돼 있어야 합니다.
 * 기본값은 웹 버전 개발 주소로 이미 등록된 http://localhost:3000 입니다.
 */
export const KAKAO_WEBVIEW_BASE_URL = process.env.EXPO_PUBLIC_KAKAO_MAP_BASE_URL?.trim() || 'http://localhost:3000';

/** HTML 안의 <script> 에 값을 넣을 때 태그가 닫히지 않도록 < 를 이스케이프합니다. */
export const toScriptValue = (value: unknown) => JSON.stringify(value).replace(/</g, '\\u003c');

interface KakaoMapPlace {
    name: string;
    address?: string;
    latitude: number | null;
    longitude: number | null;
}

/** 카카오맵 웹 링크. 좌표가 있으면 핀을 찍은 지도를, 없으면 이름(주소)으로 검색한 결과를 엽니다. */
export function getKakaoMapWebUrl(place: KakaoMapPlace): string {
    if (place.latitude != null && place.longitude != null) {
        // 링크 형식: /link/map/이름,위도,경도. 이름의 쉼표는 구분자와 겹쳐 공백으로 바꿉니다.
        const name = encodeURIComponent(place.name.replace(/,/g, ' '));
        return `https://map.kakao.com/link/map/${name},${place.latitude},${place.longitude}`;
    }
    return `https://map.kakao.com/link/search/${encodeURIComponent(place.address || place.name)}`;
}

/**
 * 장소를 카카오맵 앱으로 엽니다. 앱이 없거나 좌표가 없으면 카카오맵 웹으로 엽니다.
 * 앱 설치 여부를 미리 묻지 않고 바로 열어 보고, 실패하면 웹으로 넘어갑니다.
 */
export async function openKakaoMap(place: KakaoMapPlace): Promise<void> {
    if (place.latitude != null && place.longitude != null) {
        try {
            await Linking.openURL(`kakaomap://look?p=${place.latitude},${place.longitude}`);
            return;
        } catch {
            // 카카오맵 앱이 없으면 웹으로 엽니다.
        }
    }
    await Linking.openURL(getKakaoMapWebUrl(place));
}
