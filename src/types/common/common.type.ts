// 백엔드 common_schema.py 의 ApiResponseDTO 와 맞춥니다.
export interface ApiResponseDTO<T = null> {
    success: boolean;
    message: string;
    data: T | null;
}


export interface LabelValue {
    label: string;
    value: string;
}
