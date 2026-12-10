import { CATEGORY_LABEL, CategoryEnum } from "@/enums/shop/category.enum";
import { SHOP_ROUTE } from "@/lib/shop/shopRoutes";
import { cn } from "@/lib/utils";
import { Link } from "expo-router";
import { Image, ImageSourcePropType, Pressable, Text, View } from "react-native";

// React Native 는 이미지를 require 로 정적으로 불러와야 해서(문자열 경로 불가) 여기서 연결합니다.
const CATEGORY_IMAGE: Record<CategoryEnum, ImageSourcePropType> = {
    [CategoryEnum.ALL]: require("../../../../assets/images/shop/icon/menu-1.png"),
    [CategoryEnum.MOMCARE]: require("../../../../assets/images/shop/icon/menu-2.png"),
    [CategoryEnum.CLOTHES]: require("../../../../assets/images/shop/icon/menu-3.png"),
    [CategoryEnum.FEEDING]: require("../../../../assets/images/shop/icon/menu-4.png"),
    [CategoryEnum.SLEEP]: require("../../../../assets/images/shop/icon/menu-5.png"),
    [CategoryEnum.BATH]: require("../../../../assets/images/shop/icon/menu-6.png"),
    [CategoryEnum.PLAY]: require("../../../../assets/images/shop/icon/menu-7.png"),
    [CategoryEnum.GIFT]: require("../../../../assets/images/shop/icon/menu-8.png"),
};

interface CategoryGridProps {
    active?: CategoryEnum;
    // 주면 그 화면 안에서 바로 처리하고, 없으면 홈의 해당 분류 목록으로 이동합니다.
    onSelect?: (category: CategoryEnum) => void;
}

// 카테고리 아이콘 4 x 2
export default function CategoryGrid({ active = CategoryEnum.ALL, onSelect }: CategoryGridProps) {
    const categoryList = Object.values(CategoryEnum).map((category) => {
        const item = (
            <Pressable
                accessibilityRole="button"
                accessibilityLabel={CATEGORY_LABEL[category]}
                onPress={onSelect ? () => onSelect(category) : undefined}
                className="flex-col items-center gap-[10px]"
            >
                <View className="h-[60px] w-[60px]">
                    <Image source={CATEGORY_IMAGE[category]} className="h-full w-full" resizeMode="contain" />
                </View>
                <Text className={cn("font-pretendard text-[11px]", category === active ? "font-pretendard-bold text-brand-deep" : "text-body")}>
                    {CATEGORY_LABEL[category]}
                </Text>
            </Pressable>
        );
        return (
            <View key={category} className="w-1/4">
                {onSelect ? item : <Link href={SHOP_ROUTE.homeList({ category })} asChild>{item}</Link>}
            </View>
        );
    });

    // 4열 격자: 한 줄에 4개씩 줄바꿈
    return <View className="flex-row flex-wrap gap-y-[20px]">{categoryList}</View>;
}
