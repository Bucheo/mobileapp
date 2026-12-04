import { Stack } from 'expo-router';

/** 로그인·회원가입 화면 묶음. 로그인 여부에 따른 이동은 루트 레이아웃(Stack.Protected)이 처리합니다. */
export default function AuthLayout() {
    return <Stack screenOptions={{ headerShown: false }} />;
}
