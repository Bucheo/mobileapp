import { SHOP_LOCAL_ASSETS } from "./shopLocalImages";

const BACKEND_URL = process.env.EXPO_PUBLIC_BACKEND_URL ?? "";

// 앱에 없는 사진은 웹(frontapp)에서 불러옵니다.
// 웹 주소는 EXPO_PUBLIC_SHOP_IMAGE_URL 로 정하고, 없으면 백엔드 주소의 포트를 3001 로 바꿔 씁니다.
const IMAGE_BASE = (process.env.EXPO_PUBLIC_SHOP_IMAGE_URL ?? BACKEND_URL.replace(/:\d+$/, ":3001")).replace(/\/+$/, "");

// 서버가 준 사진 주소를 Image 의 source 로 바꿉니다. 앱에 같은 파일이 있으면 그것을 먼저 씁니다.
// 전체 주소(http://.../assets/images/shop/...)나 앞의 "/" 가 없는 주소로 저장돼 있어도 같은 파일을 찾습니다.
export const toShopImageSource = (path: string | null | undefined): number | { uri: string } | undefined => {
    if (!path) return undefined;
    const start = path.indexOf("assets/images/shop/products/");
    const local = start >= 0 ? SHOP_LOCAL_ASSETS[`/${path.slice(start).split("?")[0]}`] : undefined;
    if (local !== undefined) return local;
    if (/^(https?|file|content|data|blob):/.test(path)) return { uri: path };
    return { uri: `${IMAGE_BASE}${path.startsWith("/") ? "" : "/"}${path}` };
};

export const isShopVideo = (path: string) => /\.mp4$/i.test(path);
