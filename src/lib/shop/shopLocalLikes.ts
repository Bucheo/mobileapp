import AsyncStorage from "@react-native-async-storage/async-storage";

// 서버 없이 확인할 때 쓰는 좋아요 저장소: 상품 id 목록을 기기에 저장합니다. (앱을 다시 켜도 남습니다)
const KEY = "shop-liked-product-ids";

export const getLocalLikeIds = async (): Promise<number[]> => JSON.parse((await AsyncStorage.getItem(KEY)) ?? "[]");

export const setLocalLike = async (productId: number, liked: boolean) => {
    const others = (await getLocalLikeIds()).filter((id) => id !== productId);
    // 최근에 누른 상품이 목록 앞에 오게 합니다.
    await AsyncStorage.setItem(KEY, JSON.stringify(liked ? [productId, ...others] : others));
    return true;
};
