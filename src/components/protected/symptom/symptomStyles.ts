import { StyleSheet } from 'react-native';

import { colors } from '@/styles/tokens';

/** 증상일지 시안의 색상. 공용 토큰(tokens.js)은 수정하지 않고 이 화면에서만 씁니다. */
export const palette = {
    surface: colors.surface,
    background: '#F5F6F8',
    navy: '#1B2340',
    body: '#3B4256',
    sub: '#7A8194',
    faint: '#A4AAB8',
    mint: '#00C9A7',
    mintDeep: '#00A98C',
    mintSoft: '#E5F8F2',
    border: '#E9EBF0',
    box: '#F8F9FB',
    track: '#E6E9EC',
    dotOff: '#D3D8DD',
    yellow: '#FFF6C2',
    yellowTrack: '#F3E9A8',
    danger: '#C2415D',
    dangerSoft: '#FFF1F4',
    scrim: colors.scrim,
};

export const fonts = {
    regular: 'Pretendard-Regular',
    medium: 'Pretendard-Medium',
    bold: 'Pretendard-Bold',
};

/** 화면 공통 간격·카드·제목 스타일 */
export const common = StyleSheet.create({
    card: {
        backgroundColor: palette.surface,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: palette.border,
        padding: 16,
    },
    sectionTitle: { fontFamily: fonts.bold, fontSize: 17, lineHeight: 24, color: palette.navy },
    subTitle: { fontFamily: fonts.bold, fontSize: 14, lineHeight: 20, color: palette.navy },
    caption: { fontFamily: fonts.regular, fontSize: 12, lineHeight: 18, color: palette.sub },
    chipWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
    pressed: { opacity: 0.7 },
});
