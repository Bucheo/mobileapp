import { useLocalSearchParams } from 'expo-router';

import CommunityEditView from '@/components/protected/community/CommunityEditView';

export default function CommunityEditScreen() {
    const { postId } = useLocalSearchParams<{ postId: string }>();
    return <CommunityEditView key={postId} postId={postId} />;
}
