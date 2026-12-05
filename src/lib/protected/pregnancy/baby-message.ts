/** 임신 5주 단위(1~5주, 6~10주 …)로 아기가 전하는 한마디 */
const BABY_MESSAGES = [
    '엄마 배 속에 작고 포근한 보금자리를 찾았어요!',
    '제 심장이 콩닥콩닥 뛰기 시작했어요!',
    '손가락, 발가락이 생기고 얼굴도 조금씩 또렷해져요.',
    '엄마 목소리가 들리기 시작했어요!',
    '꼼지락꼼지락 움직이며 엄마한테 인사하고 있어요.',
    '눈을 깜빡이며 바깥의 빛을 느낄 수 있어요.',
    '하루하루 통통하게 살이 오르고 있어요.',
    '이제 곧 만나요! 세상에 나갈 준비를 마쳤어요.',
] as const;

const WEEKS_PER_STEP = 5;

/** 임신 주차에 맞는 아기의 한마디. 범위를 벗어난 주차는 처음·마지막 문구를 씁니다. */
export function getBabyMessage(weeks: number): string {
    const index = Math.floor((weeks - 1) / WEEKS_PER_STEP);
    return BABY_MESSAGES[Math.min(BABY_MESSAGES.length - 1, Math.max(0, index))];
}
