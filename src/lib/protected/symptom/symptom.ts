import type { Href } from 'expo-router';

import type { SymptomCondition, SymptomType } from '@/types/symptom/symptom.type';

// 증상일지 화면의 선택지와 표시 규칙입니다. 문구와 규칙은 웹(frontapp/lib/symptom*.ts)과 맞춥니다.

export const MEMO_MAX_LENGTH = 300;
export const DEFAULT_INTENSITY = 3;
export const LIST_PAGE_SIZE = 6;

/** 컨디션 5단계 (좋음 → 나쁨) */
export const CONDITION_OPTIONS: { value: SymptomCondition; label: string; image: number }[] = [
    { value: 'VERY_GOOD', label: '매우 좋음', image: require('../../../../assets/images/symptom/condition-very-good.png') },
    { value: 'GOOD', label: '좋음', image: require('../../../../assets/images/symptom/condition-good.png') },
    { value: 'NORMAL', label: '보통', image: require('../../../../assets/images/symptom/condition-normal.png') },
    { value: 'BAD', label: '나쁨', image: require('../../../../assets/images/symptom/condition-bad.png') },
    { value: 'VERY_BAD', label: '매우 나쁨', image: require('../../../../assets/images/symptom/condition-very-bad.png') },
];

export const getConditionOption = (value: SymptomCondition) =>
    CONDITION_OPTIONS.find((option) => option.value === value) ?? CONDITION_OPTIONS[2];

/** "5단계 중 3단계" 의 단계 번호 */
export const getConditionStep = (value: SymptomCondition) =>
    CONDITION_OPTIONS.findIndex((option) => option.value === value) + 1;

/** 컨디션 설명 문구. 시안에서 확인된 "보통"만 사용합니다. */
export const CONDITION_DESCRIPTIONS: Partial<Record<SymptomCondition, string>> = {
    NORMAL: '평소와 비슷했지만 조금 지쳤어요',
};

export const SYMPTOM_OPTIONS: { value: SymptomType; label: string }[] = [
    { value: 'MORNING_SICKNESS', label: '입덧' },
    { value: 'HEADACHE', label: '두통' },
    { value: 'ABDOMINAL_PAIN', label: '복통' },
    { value: 'BACK_PAIN', label: '허리 통증' },
    { value: 'EDEMA', label: '부종' },
    { value: 'FATIGUE', label: '피로감' },
    { value: 'DIZZINESS', label: '어지러움' },
    { value: 'HEARTBURN', label: '속쓰림' },
    { value: 'FETAL_MOVEMENT_CHANGE', label: '태동 변화' },
    { value: 'SLEEP_PROBLEM', label: '수면 문제' },
    { value: 'ETC', label: '기타' },
];

export const getSymptomLabel = (value: SymptomType) =>
    SYMPTOM_OPTIONS.find((option) => option.value === value)?.label ?? value;

export const joinSymptomLabels = (values: SymptomType[]) =>
    values.length === 0 ? '증상 없음' : values.map(getSymptomLabel).join(', ');

/** 작성 화면의 강도 이름 (1~5) */
export const INTENSITY_LABELS = ['매우 약함', '약함', '보통', '심함', '매우 심함'];
/** 상세 화면의 강도 이름 (시안에서 3은 "중간") */
export const DETAIL_INTENSITY_LABELS = ['매우 약함', '약함', '중간', '심함', '매우 심함'];

/** 목록 기간 선택 (days 가 null 이면 전체 기간) */
export const PERIOD_OPTIONS: { value: string; label: string; days: number | null }[] = [
    { value: '7', label: '최근 7일', days: 7 },
    { value: '30', label: '최근 30일', days: 30 },
    { value: '90', label: '최근 90일', days: 90 },
    { value: 'all', label: '전체', days: null },
];
export const DEFAULT_PERIOD_VALUE = '30';

// ---- 날짜 표시 (모두 한국 시간 기준) ----
const WEEKDAYS = ['일', '월', '화', '수', '목', '금', '토'];
const KST_OFFSET_MS = 9 * 60 * 60 * 1000;
const DAY_MS = 24 * 60 * 60 * 1000;
const pad = (value: number) => String(value).padStart(2, '0');

const parseDateKey = (key: string) => {
    const [year, month, day] = key.split('-').map(Number);
    return { year, month, day, utc: Date.UTC(year, month - 1, day) };
};

export const getTodayKey = () => new Date(Date.now() + KST_OFFSET_MS).toISOString().slice(0, 10);
export const getCurrentMonth = () => parseDateKey(getTodayKey()).month;
export const dayOfMonth = (key: string) => parseDateKey(key).day;
export const weekdayShort = (key: string) => WEEKDAYS[new Date(parseDateKey(key).utc).getUTCDay()];

/** "11.24" */
export const formatDotDate = (key: string) => `${pad(parseDateKey(key).month)}.${pad(parseDateKey(key).day)}`;
/** "11월 24일" */
export const formatMonthDay = (key: string) => `${parseDateKey(key).month}월 ${parseDateKey(key).day}일`;
/** "11월 24일 (화)" */
export const formatDayTitle = (key: string) => `${formatMonthDay(key)} (${weekdayShort(key)})`;

/** "오후 9:12" */
export function formatTimeLabel(iso: string) {
    const date = new Date(new Date(iso).getTime() + KST_OFFSET_MS);
    const hour = date.getUTCHours();
    return `${hour < 12 ? '오전' : '오후'} ${hour % 12 || 12}:${pad(date.getUTCMinutes())}`;
}

/** 기준일의 임신 주수에서 기록 날짜의 "임신 24주 2일"을 계산합니다. */
export function formatGestation(weeks: number, days: number, asOfKey: string, targetKey: string) {
    const diff = Math.round((parseDateKey(targetKey).utc - parseDateKey(asOfKey).utc) / DAY_MS);
    const total = weeks * 7 + days + diff;
    return total < 0 ? null : `임신 ${Math.floor(total / 7)}주 ${total % 7}일`;
}

/** 받침 유무에 따라 "이/가"를 붙입니다. */
export function withSubjectParticle(word: string) {
    const code = word.charCodeAt(word.length - 1);
    const hasBatchim = code >= 0xac00 && code <= 0xd7a3 && (code - 0xac00) % 28 !== 0;
    return `${word}${hasBatchim ? '이' : '가'}`;
}

// ---- 화면 이동 경로 ----
export const symptomListHref = (pregnancyId: string): Href => ({
    pathname: '/pregnancies/[pregnancyId]/symptoms',
    params: { pregnancyId },
});
export const symptomTodayHref = (pregnancyId: string): Href => ({
    pathname: '/pregnancies/[pregnancyId]/symptoms/today',
    params: { pregnancyId },
});
export const symptomDetailHref = (pregnancyId: string, recordId: number): Href => ({
    pathname: '/pregnancies/[pregnancyId]/symptoms/[symptomsId]',
    params: { pregnancyId, symptomsId: String(recordId) },
});
// 새로 만든 라우트는 개발 서버가 자동 생성하는 타입(.expo/types)에 늦게 반영되므로 문자열 경로로 만듭니다.
export const symptomEditHref = (pregnancyId: string, recordId: number) =>
    `/pregnancies/${encodeURIComponent(pregnancyId)}/symptoms/${recordId}/edit` as Href;
