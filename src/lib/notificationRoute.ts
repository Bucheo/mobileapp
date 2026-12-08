import type { Href } from 'expo-router';
import { prenatalRecordKey } from '@/api/pregnancies/prenatal-record.api';

type NotificationDestination = { href: Href; queryKey?: readonly string[] };

export function notificationDestination(link: string | null): NotificationDestination | null {
    switch (link) {
        case '/my#guardian-requests':
            return { href: '/my/my-guardians', queryKey: ['my-dashboard'] };
        case '/my#linked-mothers':
            return { href: '/my/my-pregnancies', queryKey: ['my-dashboard'] };
        case '/my#care-team':
            return { href: '/my/my-doctors', queryKey: ['care-context'] };
    }
    const visit = link?.match(/^\/pregnancies\/([1-9]\d*)\/calenders\?date=(\d{4}-\d{2}-\d{2})$/);
    if (visit) {
        return { href: { pathname: '/pregnancies/[pregnancyId]/calendar', params: { pregnancyId: visit[1], date: visit[2] } } };
    }
    const record = link?.match(/^\/pregnancies\/([1-9]\d*)\/records\/([1-9]\d*)$/);
    if (record) {
        return {
            href: {
                pathname: '/pregnancies/[pregnancyId]/records/[recordId]',
                params: { pregnancyId: record[1], recordId: record[2] },
            },
            queryKey: [prenatalRecordKey, record[1]],
        };
    }
    const post = link?.match(/^\/community\/([1-9]\d*)(\/edit)?$/);
    if (post) {
        return { href: { pathname: post[2] ? '/community/[postId]/edit' : '/community/[postId]', params: { postId: post[1] } } };
    }
    return null;
}
