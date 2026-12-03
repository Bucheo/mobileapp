import BottomNavigation from '@/components/common/BottomNavigation';

import { showComingSoon } from './Toast';

/** 커뮤니티 전용 선택 상태와 준비 중 안내만 지정합니다. */
export default function CommunityTabBar() {
    return (
        <BottomNavigation
            activeKey="community"
            onUnavailable={showComingSoon}
        />
    );
}
