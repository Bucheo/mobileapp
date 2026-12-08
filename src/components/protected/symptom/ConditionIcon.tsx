import { Image } from 'expo-image';

import { getConditionOption } from '@/lib/protected/symptom/symptom';
import type { SymptomCondition } from '@/types/symptom/symptom.type';

/** 컨디션 표정 이미지 */
export default function ConditionIcon({ condition, size }: { condition: SymptomCondition; size: number }) {
    const option = getConditionOption(condition);
    return (
        <Image
            source={option.image}
            accessibilityLabel={option.label}
            contentFit="contain"
            style={{ width: size, height: size }}
        />
    );
}
