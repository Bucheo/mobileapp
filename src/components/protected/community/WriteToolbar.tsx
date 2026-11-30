import { Feather, Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useState, type ReactNode } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';

import { colors } from '@/styles/tokens';

export type ToolId =
    | 'photo'
    | 'video'
    | 'sticker'
    | 'mention'
    | 'divider'
    | 'check'
    | 'link'
    | 'place'
    | 'poll';

const SIZE = 18;

const TOOLS: Record<ToolId, { label: string; icon: ReactNode }> = {
    photo: { label: '사진', icon: <MaterialCommunityIcons name="image-plus-outline" size={19} color={colors.tool} /> },
    video: { label: '동영상', icon: <Feather name="video" size={SIZE} color={colors.tool} /> },
    sticker: { label: '스티커', icon: <Feather name="smile" size={SIZE} color={colors.sticker} /> },
    mention: { label: '멘션', icon: <Feather name="at-sign" size={SIZE} color={colors.tool} /> },
    divider: { label: '구분선', icon: <Feather name="minus" size={SIZE} color={colors.tool} /> },
    check: {
        label: '체크',
        icon: <MaterialCommunityIcons name="clipboard-check-outline" size={19} color={colors.tool} />,
    },
    link: {
        label: '링크',
        icon: (
            <View className="-rotate-45">
                <Ionicons name="link-outline" size={21} color={colors.tool} />
            </View>
        ),
    },
    place: { label: '장소', icon: <Feather name="map" size={SIZE} color={colors.tool} /> },
    poll: { label: '투표', icon: <Feather name="edit" size={SIZE} color={colors.tool} /> },
};

/** 사진 첨부 후의 사진 아이콘 */
const ATTACHED_PHOTO_ICON = <Feather name="image" size={SIZE} color={colors.tool} />;

const BASIC_ORDER: ToolId[] = ['photo', 'video', 'sticker', 'mention', 'divider', 'check', 'link', 'place', 'poll'];
/** 사진을 첨부하면 장소·투표가 앞으로 옵니다. */
const ATTACHED_ORDER: ToolId[] = ['photo', 'video', 'place', 'poll', 'sticker', 'mention', 'divider', 'check', 'link'];

/** 모바일 시안에서 한 화면에 보이는 도구 수 */
const BASIC_VISIBLE = 7;
const ATTACHED_VISIBLE = 4;
/** 이 너비 이상이면 모든 도구를 한 줄에 보여줍니다. */
const SHOW_ALL_WIDTH = 460;

interface WriteToolbarProps {
    hasPhotos: boolean;
    onSelect: (tool: ToolId) => void;
}

export default function WriteToolbar({ hasPhotos, onSelect }: WriteToolbarProps) {
    const [width, setWidth] = useState(360);
    const order = hasPhotos ? ATTACHED_ORDER : BASIC_ORDER;
    const sidePadding = hasPhotos ? 18 : 6;
    const visible = width >= SHOW_ALL_WIDTH ? order.length : hasPhotos ? ATTACHED_VISIBLE : BASIC_VISIBLE;
    const itemWidth = (width - sidePadding * 2) / visible;

    return (
        <View
            className="h-[56px] border-t border-line"
            onLayout={(event) => setWidth(event.nativeEvent.layout.width)}
        >
            <ScrollView
                // 순서가 바뀌면 처음 위치부터 다시 보여줍니다.
                key={hasPhotos ? 'attached' : 'basic'}
                horizontal
                keyboardShouldPersistTaps="handled"
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={{ paddingHorizontal: sidePadding }}
            >
                {order.map((id) => (
                    <Pressable
                        key={id}
                        accessibilityRole="button"
                        onPress={() => onSelect(id)}
                        style={{ width: itemWidth }}
                        className="items-center pt-[7px] active:opacity-60"
                    >
                        <View className="h-[22px] justify-center">{id === 'photo' && hasPhotos ? ATTACHED_PHOTO_ICON : TOOLS[id].icon}</View>
                        <Text className="mt-[3px] font-pretendard text-[9px] leading-[13px] text-body">
                            {TOOLS[id].label}
                        </Text>
                    </Pressable>
                ))}
            </ScrollView>
        </View>
    );
}
