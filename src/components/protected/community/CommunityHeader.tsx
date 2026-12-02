import { Feather } from '@expo/vector-icons';

import AppHeader from '@/components/common/AppHeader';
import { backToFeed, openSearch } from '@/lib/protected/community/navigation';
import { colors } from '@/styles/tokens';

import IconButton from './IconButton';

interface CommunityHeaderProps {
    title?: string;
    showSearch?: boolean;
}

export default function CommunityHeader({ title, showSearch }: CommunityHeaderProps) {
    return (
        <AppHeader
            title={title}
            onBack={backToFeed}
            rightContent={showSearch ? (
                <IconButton label="검색" onPress={openSearch}>
                    <Feather name="search" size={19} color={colors.ink} />
                </IconButton>
            ) : undefined}
        />
    );
}
