import { router } from 'expo-router';
import { Alert } from 'react-native';

import { apiRequest } from '@/api/client';
import { symptomListHref } from '@/lib/protected/symptom/symptom';
import type { PregnancyVO } from '@/types/pregnancy/pregnancy.type';

/**
 * 하단 "증상일지" 탭의 이동 처리 (웹 메인 화면의 "증상 일지" 바로가기와 같은 규칙).
 * 현재 임신 정보가 있으면 증상 목록으로, 없으면 임신 정보 등록 화면으로 이동합니다.
 */
export async function openSymptomDiary() {
    try {
        const pregnancy = await apiRequest<PregnancyVO | null>('/pregnancies/current');
        if (pregnancy) router.replace(symptomListHref(String(pregnancy.id)));
        else router.push('/pregnancies/new');
    } catch (error) {
        Alert.alert('안내', error instanceof Error ? error.message : '증상일지를 열지 못했어요.');
    }
}
