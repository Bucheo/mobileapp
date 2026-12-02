import { router } from 'expo-router';
import { Pressable, Text, View } from 'react-native';

import { ApiError } from '@/api/client';
import ErrorComponent from '@/components/common/ErrorComponent';
import Loading from '@/components/common/Loading';
import { usePostDetail } from '@/hooks/protected/community/usePostDetail';
import { isLocalPostId, useCommunityStore } from '@/lib/communityLocalStore';

import CommunityCommentSection from './CommunityCommentSection';
import CommunityHeader from './CommunityHeader';
import CommunityLayout from './CommunityLayout';
import PostDetail from './PostDetail';
import { showToast } from './Toast';

const showLoginRequired = () => showToast('로그인 연동 후 이용할 수 있어요.');

function NotFound() {
    return (
        <View className="flex-1 items-center justify-center gap-[12px]">
            <Text className="font-pretendard text-[14px] text-muted">게시글을 찾을 수 없어요.</Text>
            <Pressable accessibilityRole="link" onPress={() => router.replace('/community')}>
                <Text className="font-pretendard-bold text-[14px] text-brand-deep">커뮤니티로 가기</Text>
            </Pressable>
        </View>
    );
}

/** 이 기기에서 작성해 아직 서버에 없는 글 */
function LocalPostDetail({ postId }: { postId: string }) {
    const post = useCommunityStore((state) => state.posts.find((item) => item.id === postId));
    const liked = useCommunityStore((state) => state.likedIds.includes(postId));
    const toggleLike = useCommunityStore((state) => state.toggleLike);
    const addComment = useCommunityStore((state) => state.addComment);

    if (!post) {
        return (
            <CommunityLayout>
                <CommunityHeader />
                <NotFound />
            </CommunityLayout>
        );
    }

    return (
        <PostDetail
            post={post}
            showPollResult={Boolean(post.isMine)}
            liked={liked}
            likeCount={post.likeCount + (liked ? 1 : 0)}
            onToggleLike={() => toggleLike(post.id)}
            comments={<CommunityCommentSection comments={post.comments} />}
            onSubmitComment={(body) => addComment(post.id, body)}
        />
    );
}

function ServerPostDetail({ postId }: { postId: string }) {
    const { valid, post, comments } = usePostDetail(postId);

    if (!post.data) {
        const notFound = !valid || (post.error instanceof ApiError && post.error.status === 404);
        return (
            <CommunityLayout>
                <CommunityHeader />
                {notFound ? (
                    <NotFound />
                ) : post.isError ? (
                    <ErrorComponent message={post.error.message} onRetry={() => post.refetch()} />
                ) : (
                    <Loading />
                )}
            </CommunityLayout>
        );
    }

    return (
        <PostDetail
            post={post.data}
            // 투표 참여는 로그인이 필요해 지금은 현황만 보여줍니다.
            showPollResult
            liked={false}
            likeCount={post.data.likeCount}
            onToggleLike={showLoginRequired}
            comments={
                comments.data ? (
                    <CommunityCommentSection comments={comments.data} />
                ) : comments.isError ? (
                    <ErrorComponent message={comments.error.message} onRetry={() => comments.refetch()} />
                ) : (
                    <Loading />
                )
            }
            onCommentUnavailable={showLoginRequired}
        />
    );
}

export default function PostDetailView({ postId }: { postId: string }) {
    return isLocalPostId(postId) ? <LocalPostDetail postId={postId} /> : <ServerPostDetail postId={postId} />;
}
