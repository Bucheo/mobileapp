import { Redirect } from 'expo-router';

/** TODO: 홈 화면 구현 전까지는 커뮤니티로 이동합니다. */
export default function HomeScreen() {
    return <Redirect href="/community" />;
}
