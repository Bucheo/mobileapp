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

/** 01012345678 → 010-1234-5678 (입력 중에도 사용합니다) */
export function formatPhone(value: string): string {
    const digits = value.replace(/\D/g, '').slice(0, 11);
    if (digits.length < 4) return digits;
    if (digits.length < 8) return `${digits.slice(0, 3)}-${digits.slice(3)}`;
    return digits.length === 11
        ? `${digits.slice(0, 3)}-${digits.slice(3, 7)}-${digits.slice(7)}`
        : `${digits.slice(0, 3)}-${digits.slice(3, 6)}-${digits.slice(6)}`;
}
