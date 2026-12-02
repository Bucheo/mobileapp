import type { ReactNode } from 'react';

import type { PostMedia } from '@/types/community/community.type';

import PostImage from './PostImage';
import PostVideo from './PostVideo';

/** 본문에 넣은 사진 또는 동영상 */
export default function PostMediaView({ media, children }: { media: PostMedia; children?: ReactNode }) {
    const View = media.type === 'video' ? PostVideo : PostImage;
    return <View media={media}>{children}</View>;
}
