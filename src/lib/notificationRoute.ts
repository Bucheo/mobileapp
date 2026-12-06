import type { Href } from 'expo-router';

export function notificationRoute(link: string | null): Href | null {
    const visit = link?.match(/^\/pregnancies\/([1-9]\d*)\/calenders\?date=(\d{4}-\d{2}-\d{2})$/);
    if (visit) {
        return { pathname: '/pregnancies/[pregnancyId]/calendar', params: { pregnancyId: visit[1], date: visit[2] } };
    }
    const post = link?.match(/^\/community\/([1-9]\d*)(\/edit)?$/);
    if (post) {
        return { pathname: post[2] ? '/community/[postId]/edit' : '/community/[postId]', params: { postId: post[1] } };
    }
    return null;
}
