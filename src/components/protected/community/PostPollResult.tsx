import { Text, View } from 'react-native';

import type { Poll } from '@/types/community/community.type';

/** 작성자에게 보여주는 투표 현황. 저장소의 득표수가 바뀌면 바로 다시 그립니다. */
export default function PostPollResult({ poll }: { poll: Poll }) {
    const voterCount = poll.voterCount ?? 0;

    return (
        <View className="gap-[8px]" accessibilityLiveRegion="polite">
            <View className="flex-row items-center justify-between">
                <Text className="font-pretendard-bold text-[13px] text-ink">
                    실시간 투표 결과{poll.multiple ? ' · 중복 선택' : ''}
                </Text>
                <Text className="font-pretendard text-[11px] text-faint">{voterCount}명 참여</Text>
            </View>
            {poll.question && <Text className="font-pretendard text-[13px] text-body">{poll.question}</Text>}
            {poll.options.map((option, index) => {
                const count = poll.votes?.[index] ?? 0;
                // 참여 인원 대비 비율. 중복 선택이면 합계가 100%를 넘을 수 있습니다.
                const percent = voterCount > 0 ? Math.round((count / voterCount) * 100) : 0;
                return (
                    <View
                        key={`${index}-${option}`}
                        accessible
                        accessibilityLabel={`${option}, ${count}표, ${percent}%`}
                        className="min-h-[44px] justify-center overflow-hidden rounded-[13px] border border-outline"
                    >
                        <View className="absolute bottom-0 left-0 top-0 bg-mint" style={{ width: `${percent}%` }} />
                        <View className="flex-row items-center justify-between gap-[10px] px-[14px] py-[10px]">
                            <Text className="flex-1 font-pretendard text-[13px] text-ink">{option}</Text>
                            <Text className="font-pretendard-medium text-[12px] text-body">
                                {count}표 · {percent}%
                            </Text>
                        </View>
                    </View>
                );
            })}
        </View>
    );
}
