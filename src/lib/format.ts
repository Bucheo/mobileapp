const pad = (value: number) => String(value).padStart(2, '0');

/** 오늘 작성한 글은 HH:mm, 그 외에는 MM.DD */
export function formatPostTime(createdAt: string, now: Date = new Date()): string {
    const date = new Date(createdAt);
    return date.toDateString() === now.toDateString()
        ? `${pad(date.getHours())}:${pad(date.getMinutes())}`
        : `${pad(date.getMonth() + 1)}.${pad(date.getDate())}`;
}

/** 1071 → "1,071" */
export function formatCount(value: number): string {
    return String(value).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}
