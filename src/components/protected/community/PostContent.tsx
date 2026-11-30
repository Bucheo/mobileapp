import { Text, View } from 'react-native';

import type { Post, PostBlock } from '@/types/community/community.type';

import PostMediaView from './PostMediaView';

/** 블록 정보가 없는 글은 첨부 파일 다음에 본문을 보여줍니다. */
const fallbackBlocks = (post: Post): PostBlock[] => [
    ...post.media.map((media): PostBlock => ({ id: media.id, type: 'media', media })),
    { id: `${post.id}-body`, type: 'text', text: post.body },
];

/** 상세 화면의 본문. 작성한 순서대로 글과 사진·동영상을 보여줍니다. */
export default function PostContent({ post }: { post: Post }) {
    return (
        <View className="gap-[14px] px-[16px]">
            {(post.blocks ?? fallbackBlocks(post)).map((block) =>
                block.type === 'media' ? (
                    <PostMediaView key={block.id} media={block.media} />
                ) : (
                    <Text key={block.id} className="font-pretendard text-[15px] leading-[22px] text-body">
                        {block.text}
                    </Text>
                ),
            )}
        </View>
    );
}
