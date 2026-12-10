// 상품 분류. ALL 은 화면에서만 쓰는 값이라 서버에는 보내지 않고, 나머지는 서버 CategoryEnum 과 같은 값입니다.
export enum CategoryEnum {
    ALL = "ALL", // 전체
    MOMCARE = "mom", // 엄마 케어
    CLOTHES = "clothes", // 의류·잡화
    FEEDING = "feeding", // 수유·이유
    SLEEP = "sleep", // 수면·침구
    BATH = "bath", // 목욕·위생
    PLAY = "play", // 외출·놀이
    GIFT = "gift", // 선물 세트
}

export const CATEGORY_LABEL: Record<CategoryEnum, string> = {
    [CategoryEnum.ALL]: "전체",
    [CategoryEnum.MOMCARE]: "엄마 케어",
    [CategoryEnum.CLOTHES]: "의류·잡화",
    [CategoryEnum.FEEDING]: "수유·이유",
    [CategoryEnum.SLEEP]: "수면·침구",
    [CategoryEnum.BATH]: "목욕·위생",
    [CategoryEnum.PLAY]: "외출·놀이",
    [CategoryEnum.GIFT]: "선물 세트",
};

export const getCategoryLabel = (category: string) => CATEGORY_LABEL[category as CategoryEnum] ?? category;
