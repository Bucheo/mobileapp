// 백엔드 PageResponseDTO (이 응답만 키가 snake_case 입니다)
export interface PageDTO<T> {
    total_count: number;
    total_pages: number;
    offset: number;
    limit: number;
    items: T[] | null;
}
