// 12900 → "12,900원"
export const formatWon = (value: number) => `${value.toLocaleString("ko-KR")}원`;

// "2026-11-25T09:00:00+09:00" → "2026.11.25"
export const formatDate = (value: string | Date) => {
    const date = new Date(value);
    const pad = (n: number) => String(n).padStart(2, "0");
    return `${date.getFullYear()}.${pad(date.getMonth() + 1)}.${pad(date.getDate())}`;
};

// 개월 수만큼 이전 날짜 (주문 내역 조회 기간 계산용)
export const monthsAgo = (months: number, from: Date = new Date()) => {
    const date = new Date(from);
    date.setMonth(date.getMonth() - months);
    return date;
};
