import { router } from 'expo-router';

export const openPost = (postId: string) =>
    router.push({ pathname: '/community/[postId]', params: { postId } });

export const openWrite = () => router.push('/community/new');

export const openEdit = (postId: string) =>
    router.push({ pathname: '/community/[postId]/edit', params: { postId } });

export const openSearch = () => router.push('/community/search');

/** 딥링크로 바로 진입해 돌아갈 곳이 없으면 커뮤니티 홈으로 보냅니다. */
export function backToFeed() {
    if (router.canGoBack()) router.back();
    else router.replace('/community');
}
