import { useLocalSearchParams } from 'expo-router';

import PostDetailView from '@/components/protected/community/PostDetailView';

export default function CommunityPostScreen() {
    const { postId } = useLocalSearchParams<{ postId: string }>();
    return <PostDetailView key={postId} postId={postId} />;
}
