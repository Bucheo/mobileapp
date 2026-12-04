import { Image } from 'expo-image';
import { Image as NativeImage } from 'react-native';

const helpBanner = require('@/assets/images/banners/help_banner_hd.png');
const bannerSize = NativeImage.resolveAssetSource(helpBanner);

export default function HelpBanner() {
    const width = bannerSize?.width;
    const height = bannerSize?.height;
    if (typeof width !== 'number' || typeof height !== 'number' || height <= 0) return null;

    return (
        <Image
            source={helpBanner}
            accessible
            accessibilityLabel="도움이 필요하신가요? 궁금한 점이 생기면 NESTEP 고객센터가 함께할게요."
            contentFit="contain"
            style={{
                width: '100%',
                aspectRatio: width / height,
                borderRadius: 20,
                overflow: 'hidden',
            }}
        />
    );
}
