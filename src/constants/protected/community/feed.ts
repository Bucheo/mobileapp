import type { Board, BoardId, FeedTab } from '@/types/community/community.type';

export const BOARDS: Board[] = [
    { id: 'all', emoji: '📋', label: '전체 피드' },
    { id: 'pregnancy', emoji: '🤍', label: '임신 이야기' },
    { id: 'parenting', emoji: '🧸', label: '육아 이야기' },
    { id: 'neighborhood', emoji: '🏡', label: '우리 동네' },
    { id: 'health', emoji: '🩺', label: '건강・병원' },
    { id: 'living', emoji: '👐', label: '살림・추천' },
];

export function getBoard(id: BoardId): Board {
    return BOARDS.find((board) => board.id === id) ?? BOARDS[0];
}

export const FEED_TABS: { id: FeedTab; label: string; hasDot?: boolean }[] = [
    { id: 'all', label: '전체 피드' },
    { id: 'popular', label: '인기글', hasDot: true },
    { id: 'latest', label: '최신글' },
];

export const DAILY_QUOTE = {
    lead: '완벽하지 않아도 괜찮아요.',
    cheer: '오늘도 충분히 잘하고 있어요.',
};

export const NOTICE_POST_ID = '3';

export const POPULAR_KEYWORDS = [
    '임신28주', '초유팁', '이유식단계', '수면교육', '정밀초음파',
    '산모교실', '40주 여정', '건강 상담', '우리 동네', '베이비샵',
];

/** 브랜드명은 시안에서 아직 정해지지 않은 자리표시입니다. */
export const BRAND_RANKS = Array.from({ length: 10 }, (_, index) => ({
    rank: index + 1,
    name: '[브랜드명]',
    rising: index !== 0,
}));

export const POST_PREFIXES = ['질문', '후기', '정보', '일상'];

export const STICKERS = [
    '😊', '😘', '🥰', '😂', '🥲', '😭', '🤗', '🤰',
    '👶', '🍼', '🧸', '🌱', '🌸', '💚', '💛', '✨',
    '😄', '😆', '😍', '🤩', '😌', '😴', '🥱', '🤔',
    '😮', '😅', '😢', '🥺', '😤', '🤒', '🤢', '🥳',
    '👍', '👏', '🙏', '💪', '🤝', '👨‍👩‍👧', '🤱', '🚼',
    '❤️', '🧡', '💗', '💕', '⭐', '🎉', '🎂', '🎁',
    '🌷', '🍀', '🌈', '☀️', '🌙', '🍓', '🍎', '☕',
];

export const MAX_PHOTOS = 10;
export const MAX_POLL_OPTIONS = 10;
