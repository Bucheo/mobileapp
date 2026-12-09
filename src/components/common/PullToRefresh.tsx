import { useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import { RefreshControl, type RefreshControlProps } from 'react-native';

import { colors } from '@/styles/tokens';

type PullToRefreshProps = Omit<RefreshControlProps, 'refreshing' | 'onRefresh'> & {
    /** React Query 밖에서 불러오는 데이터가 있을 때 함께 다시 불러옵니다. */
    onRefresh?: () => unknown;
};

/**
 * 화면 맨 위에서 더 끌어내리면 지금 화면이 쓰는 데이터를 다시 불러옵니다.
 * ScrollView 의 refreshControl 에 넣어 사용합니다. (웹은 지원하지 않습니다)
 */
export default function PullToRefresh({ onRefresh, ...props }: PullToRefreshProps) {
    const queryClient = useQueryClient();
    const [refreshing, setRefreshing] = useState(false);

    const refresh = async () => {
        setRefreshing(true);
        try {
            await Promise.all([queryClient.refetchQueries({ type: 'active' }), onRefresh?.()]);
        } finally {
            setRefreshing(false);
        }
    };

    // Android 의 ScrollView 는 style·children 을 넣어 주므로 받은 props 를 그대로 넘겨야 합니다.
    return (
        <RefreshControl
            tintColor={colors.brand}
            colors={[colors.brand]}
            {...props}
            refreshing={refreshing}
            onRefresh={refresh}
        />
    );
}
