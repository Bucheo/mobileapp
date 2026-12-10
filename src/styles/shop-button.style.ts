import { ButtonSizeEnum, ButtonVariantEnum } from "@/enums/shop/common.enum";

// React Native 는 글자 스타일이 Text 에만 적용되므로, 버튼(View)용과 글자(Text)용 클래스를 나눠 둡니다.
export const BUTTON_STYLES = {
    // 버튼 공통 스타일 (모양)
    base: "flex-row items-center justify-center gap-1 rounded-full",
    // 비활성일 때
    disabled: "opacity-40",
    // 글자 공통 스타일
    textBase: "font-bold",
    // 버튼 디자인별 배경·테두리
    variant: {
        [ButtonVariantEnum.PRIMARY]: "bg-brand active:bg-brand-deep",
        [ButtonVariantEnum.OUTLINE]: "border border-brand bg-white active:bg-mint-soft",
        [ButtonVariantEnum.LINE]: "border border-outline bg-white active:bg-field",
        [ButtonVariantEnum.SOFT]: "bg-mint active:bg-mint-soft",
        [ButtonVariantEnum.WHITE]: "bg-white active:bg-field",
    },
    // 버튼 디자인별 글자 색
    text: {
        [ButtonVariantEnum.PRIMARY]: "text-white",
        [ButtonVariantEnum.OUTLINE]: "text-brand-deep",
        [ButtonVariantEnum.LINE]: "text-ink",
        [ButtonVariantEnum.SOFT]: "text-brand-deep",
        [ButtonVariantEnum.WHITE]: "text-ink",
    },
    // 버튼 크기별 높이, 좌우 안쪽 여백
    size: {
        [ButtonSizeEnum.SMALL]: "h-8 px-3",
        [ButtonSizeEnum.MEDIUM]: "h-11 px-5",
        [ButtonSizeEnum.LARGE]: "h-[52px] px-6",
    },
    // 버튼 크기별 글자 크기
    textSize: {
        [ButtonSizeEnum.SMALL]: "text-[12px]",
        [ButtonSizeEnum.MEDIUM]: "text-[14px]",
        [ButtonSizeEnum.LARGE]: "text-[16px]",
    },
}
