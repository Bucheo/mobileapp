import { Ionicons } from '@expo/vector-icons';
import { Pressable, Text, View } from 'react-native';

import type { JoinFormErrors } from '@/lib/joinForm';

interface JoinAgreementProps {
    agreeHealthData: boolean;
    agreeTerms: boolean;
    errors: JoinFormErrors;
    onToggle: (key: 'agreeHealthData' | 'agreeTerms') => void;
}

function Checkbox({ checked }: { checked: boolean }) {
    return (
        <View
            className={`h-[20px] w-[20px] items-center justify-center rounded-[5px] border ${
                checked ? 'border-brand bg-brand' : 'border-disabled bg-white'
            }`}
        >
            {checked && <Ionicons name="checkmark" size={14} color="#FFFFFF" />}
        </View>
    );
}

function AgreementRow({ label, checked, error, onPress }: {
    label: string;
    checked: boolean;
    error?: string;
    onPress: () => void;
}) {
    return (
        <View>
            <View className="flex-row items-center">
                <Pressable
                    accessibilityRole="checkbox"
                    accessibilityState={{ checked }}
                    accessibilityLabel={`필수 ${label}`}
                    onPress={onPress}
                    hitSlop={6}
                    className="flex-1 flex-row items-center gap-[10px]"
                >
                    <Checkbox checked={checked} />
                    <Text className="flex-1 font-pretendard text-[14px] leading-[20px] text-ink">
                        <Text className="font-pretendard-bold text-brand">[필수]</Text>
                        {'  '}
                        {label}
                    </Text>
                </Pressable>
                {/* TODO: 약관 화면이 준비되면 연결합니다. (웹 프론트도 아직 "#") */}
                <Text className="ml-[8px] font-pretendard text-[13px] text-muted">보기</Text>
            </View>
            {error && (
                <Text className="ml-[30px] mt-[4px] font-pretendard text-[12px] leading-[17px] text-red-500">
                    {error}
                </Text>
            )}
        </View>
    );
}

/** 필수 약관 동의란 (웹 프론트 JoinAgreement 와 같은 항목) */
export default function JoinAgreement({ agreeHealthData, agreeTerms, errors, onToggle }: JoinAgreementProps) {
    return (
        <View className="gap-[14px] rounded-[12px] bg-field px-[16px] py-[16px]">
            <AgreementRow
                label="건강 정보 제3자 제공 동의"
                checked={agreeHealthData}
                error={errors.agreeHealthData}
                onPress={() => onToggle('agreeHealthData')}
            />
            <AgreementRow
                label="서비스 약관 동의"
                checked={agreeTerms}
                error={errors.agreeTerms}
                onPress={() => onToggle('agreeTerms')}
            />
        </View>
    );
}
