import { apiRequest } from '@/api/client';

export interface UserNotification {
    id: number;
    type: string;
    title: string;
    body: string;
    link: string | null;
    created_at: string;
    read: boolean;
}

export const NOTIFICATION_KEY = ['user-notifications'];

export const getNotifications = (page: number, signal?: AbortSignal) =>
    apiRequest<{ items: UserNotification[]; has_more: boolean }>('/users/me/notifications', {
        query: { page }, signal,
    });

export const getNotification = (id: number, signal?: AbortSignal) =>
    apiRequest<UserNotification>(`/users/me/notifications/${id}`, { signal });

export const getAppointmentReminder = (id: number, signal?: AbortSignal) =>
    apiRequest<{ link: string }>(`/users/me/appointment-reminders/${id}`, { signal });

export const readNotification = (id: number, signal?: AbortSignal) =>
    apiRequest<{ updated: number }>('/users/me/notifications/read', {
        method: 'POST', query: { ids: id }, signal,
    });

export const changePushDevice = (token: string, method: 'PUT' | 'DELETE', signal?: AbortSignal) =>
    apiRequest<null>('/users/me/push-device', { method, body: { token }, signal, timeoutMs: 4000 });
