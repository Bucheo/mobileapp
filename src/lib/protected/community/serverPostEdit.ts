import { uploadPostImage, uploadPostVideo, type UploadFile } from '@/api/community/community.api';
import { DEFAULT_SERVER_PREFIX } from '@/constants/protected/community/feed';
import type { NewPost, Post, PostMedia } from '@/types/community/community.type';
import type { PostEditResponse, PostUpdateRequest } from '@/types/community/communityFeed.type';

/** 수정 화면에 채울 서버 글. 첨부는 serverId 로 기존 파일임을 표시합니다. */
export function toEditingPost(data: PostEditResponse): Post {
    const media: PostMedia[] = [
        ...data.photos.map(
            (photo): PostMedia => ({ id: `server-photo-${photo.id}`, type: 'image', uri: photo.url, serverId: photo.id }),
        ),
        ...data.videos.map(
            (video): PostMedia => ({
                id: `server-video-${video.id}`,
                type: 'video',
                uri: video.url,
                serverId: video.id,
                duration: video.duration,
            }),
        ),
    ];
    return {
        id: String(data.id),
        boardId: data.category,
        prefix: data.prefix,
        title: data.title,
        body: data.content,
        // 서버 글은 본문과 첨부를 따로 저장해 첨부를 먼저 보여 줍니다.
        blocks: [
            ...media.map((item) => ({ id: item.id, type: 'media' as const, media: item })),
            { id: `server-text-${data.id}`, type: 'text' as const, text: data.content },
        ],
        media,
        place: data.place ?? undefined,
        poll: data.poll
            ? { question: data.poll.question, options: data.poll.options, multiple: data.poll.allowMultiple }
            : undefined,
        author: { nickname: '', role: '', emoji: '' },
        createdAt: '',
        viewCount: 0,
        likeCount: 0,
        tags: [],
        comments: [],
        isMine: true,
    };
}

const toUploadFile = (media: PostMedia, index: number): UploadFile => {
    const fallbackType = media.type === 'image' ? 'image/jpeg' : 'video/mp4';
    const type = media.mimeType || fallbackType;
    const extension = type.split('/')[1] || (media.type === 'image' ? 'jpg' : 'mp4');
    return {
        uri: media.uri ?? '',
        name: media.fileName || `${media.type}-${Date.now()}-${index}.${extension}`,
        type,
    };
};

/** 새로 고른 사진·동영상을 올리고 수정 요청 본문을 만듭니다. */
export async function buildUpdateRequest(draft: NewPost): Promise<PostUpdateRequest> {
    if (draft.boardId === 'all') throw new Error('게시판을 선택해 주세요.');
    const isNew = (media: PostMedia) => media.serverId == null && Boolean(media.uri);
    const images = draft.media.filter((media) => media.type === 'image');
    const videos = draft.media.filter((media) => media.type === 'video');

    const [photos, uploadedVideos] = await Promise.all([
        Promise.all(
            images.filter(isNew).map(async (media, index) => {
                const uploaded = await uploadPostImage(toUploadFile(media, index));
                return { key: uploaded.originalKey, url: uploaded.originalUrl, thumbUrl: uploaded.thumbUrl };
            }),
        ),
        Promise.all(
            videos.filter(isNew).map(async (media, index) => {
                const uploaded = await uploadPostVideo(toUploadFile(media, index));
                return { key: uploaded.fileKey, url: uploaded.fileUrl, duration: media.duration ?? 0 };
            }),
        ),
    ]);

    return {
        category: draft.boardId,
        prefix: draft.prefix || DEFAULT_SERVER_PREFIX,
        title: draft.title,
        content: draft.body,
        isPublic: true,
        photos,
        videos: uploadedVideos,
        place: draft.place ?? null,
        poll: draft.poll
            ? {
                  // 앱의 투표 화면에는 질문 칸이 없어 새 투표는 글 제목을 질문으로 씁니다.
                  question: draft.poll.question || draft.title,
                  options: draft.poll.options,
                  allowMultiple: draft.poll.multiple,
              }
            : null,
        keepPhotoIds: images.flatMap((media) => (media.serverId == null ? [] : [media.serverId])),
        keepVideoIds: videos.flatMap((media) => (media.serverId == null ? [] : [media.serverId])),
    };
}
