import { Stack } from 'expo-router';

/** TODO: 인증 구현 후 로그인 여부 확인을 추가합니다. */
export default function ProtectedLayout() {
    return <Stack screenOptions={{ headerShown: false }} />;
}
