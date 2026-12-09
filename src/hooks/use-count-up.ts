import { useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { useReducedMotion } from 'react-native-reanimated';

/**
 * 화면에 들어올 때마다 0 → 1 로 올라가는 진행률입니다. 숫자에 곱해 카운트업 효과를 냅니다.
 * 기기에서 "동작 줄이기"를 켰으면 바로 1 입니다.
 */
export function useCountUp(duration = 1200): number {
    const reducedMotion = useReducedMotion();
    const [progress, setProgress] = useState(0);

    useFocusEffect(
        useCallback(() => {
            if (reducedMotion) return;
            let start: number | undefined;
            let frame = requestAnimationFrame(function tick(now) {
                start ??= now;
                const t = Math.min(1, Math.max(0, (now - start) / duration));
                // 끝으로 갈수록 천천히 멈춥니다.
                setProgress(1 - (1 - t) ** 3);
                if (t < 1) frame = requestAnimationFrame(tick);
            });
            return () => {
                cancelAnimationFrame(frame);
                setProgress(0);
            };
        }, [duration, reducedMotion]),
    );

    return reducedMotion ? 1 : progress;
}
