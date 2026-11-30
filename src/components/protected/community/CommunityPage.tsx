import { Feather } from '@expo/vector-icons';
import { useRef, useState } from 'react';
import { Pressable, ScrollView, Text, View, type ScrollViewInstance } from 'react-native';

import { FEED_TABS, getBoard, NOTICE_POST_ID } from '@/constants/protected/community/feed';
import { useCommunityStore } from '@/lib/communityLocalStore';
import { openPost } from '@/lib/protected/community/navigation';
import type { BoardId, FeedTab, Post } from '@/types/community/community.type';

import BoardSheet from './BoardSheet';
import CategoryList from './CategoryList';
import CommunityHeader from './CommunityHeader';
import CommunityLayout from './CommunityLayout';
import CommunityTabBar from './CommunityTabBar';
import DailyQuoteCard from './DailyQuoteCard';
import JoinPromoBanner from './JoinPromoBanner';
import NewsBanner from './NewsBanner';
import PopularPosts from './PopularPosts';
import PostList from './PostList';
import ShopBanner from './ShopBanner';
import SortTabs from './SortTabs';
import { showComingSoon, showToast } from './Toast';
import WritePostButton from './WritePostButton';

/** 이 거리 이상 스크롤하면 맨 위로 버튼을 보여줍니다. */
const SCROLL_TOP_THRESHOLD = 160;
/** 전체 피드에서 배너·인기글 위에 먼저 보여주는 글 수 */
const LEAD_POST_COUNT = 2;

const popularity = (post: Post) => post.popularLikeCount ?? post.likeCount;
const byPopularity = (a: Post, b: Post) => popularity(b) - popularity(a);
const byNewest = (a: Post, b: Post) => b.createdAt.localeCompare(a.createdAt);

export default function CommunityPage() {
    const posts = useCommunityStore((state) => state.posts);
    const likedIds = useCommunityStore((state) => state.likedIds);
    const joined = useCommunityStore((state) => state.joined);
    const join = useCommunityStore((state) => state.join);
    const [tab, setTab] = useState<FeedTab>('all');
    const [boardId, setBoardId] = useState<BoardId>('all');
    const [filterOpen, setFilterOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const scrollRef = useRef<ScrollViewInstance>(null);

    const filtered = boardId === 'all' ? posts : posts.filter((post) => post.boardId === boardId);
    const sorted =
        tab === 'popular'
            ? [...filtered].sort(byPopularity)
            : tab === 'latest'
              ? [...filtered].sort(byNewest)
              : filtered;
    const isHome = tab === 'all' && boardId === 'all';
    const notice = posts.find((post) => post.id === NOTICE_POST_ID);
    // 시안의 순서(누적 공감 수가 있는 글, 등록된 순서)를 그대로 보여줍니다.
    const popular = posts.filter((post) => post.popularLikeCount !== undefined);
    const scopeLabel = boardId === 'all' ? FEED_TABS.find((item) => item.id === tab)?.label : getBoard(boardId).label;

    const scrollToTop = () => scrollRef.current?.scrollTo({ y: 0, animated: true });

    const changeTab = (next: FeedTab) => {
        setTab(next);
        scrollToTop();
    };

    return (
        <CommunityLayout>
            <CommunityHeader title="커뮤니티" showSearch />
            <SortTabs value={tab} onChange={changeTab} />
            <CategoryList selectedId={boardId} onSelect={setBoardId} onOpenFilter={() => setFilterOpen(true)} />

            <View className="flex-1">
                <ScrollView
                    ref={scrollRef}
                    scrollEventThrottle={64}
                    onScroll={({ nativeEvent }) => setScrolled(nativeEvent.contentOffset.y > SCROLL_TOP_THRESHOLD)}
                    contentContainerStyle={{ paddingBottom: 14 }}
                >
                    {isHome && notice && <NewsBanner title={notice.title} onPress={() => openPost(notice.id)} />}
                    <View className="px-[16px] pt-[17px]">
                        <Text
                            accessibilityRole="header"
                            className="font-pretendard-bold text-[20px] leading-[28px] text-ink"
                        >
                            우리의 이야기가 모이는 곳 ✨
                        </Text>
                        <Text className="mt-[3px] font-pretendard text-[12px] leading-[18px] text-faint">
                            임신과 육아의 순간을 나누고, 서로의 하루를 응원해요!
                        </Text>
                        <Text className="mb-[6px] mt-[16px] font-pretendard text-[10px] leading-[14px] text-faint">
                            {scopeLabel} · 이야기 {sorted.length}개
                        </Text>
                    </View>

                    {isHome ? (
                        <>
                            <PostList posts={sorted.slice(0, LEAD_POST_COUNT)} />
                            {/* 가입 전에만 보이는 안내 카드 */}
                            {!joined && (
                                <View className="gap-[11px] pt-[12px]">
                                    <DailyQuoteCard />
                                    <JoinPromoBanner
                                        onJoin={() => {
                                            join();
                                            showToast('커뮤니티에 가입했어요.');
                                        }}
                                    />
                                </View>
                            )}
                            <View className={joined ? 'pt-[13px]' : 'pt-[17px]'}>
                                <ShopBanner onPress={showComingSoon} />
                            </View>
                            <PopularPosts posts={popular} likedIds={likedIds} onMore={() => changeTab('popular')} />
                            <PostList posts={sorted.slice(LEAD_POST_COUNT)} />
                        </>
                    ) : (
                        <PostList posts={sorted} emptyMessage="아직 이야기가 없어요. 첫 글을 남겨보세요." />
                    )}
                </ScrollView>

                <View pointerEvents="box-none" className="absolute bottom-[12px] right-[17px] items-center gap-[10px]">
                    {scrolled && (
                        <Pressable
                            accessibilityRole="button"
                            accessibilityLabel="맨 위로"
                            onPress={scrollToTop}
                            className="h-[42px] w-[42px] items-center justify-center rounded-full bg-faint active:opacity-80"
                        >
                            <Feather name="arrow-up" size={19} color="#FFFFFF" />
                        </Pressable>
                    )}
                    <WritePostButton />
                </View>
            </View>

            <CommunityTabBar />
            <BoardSheet
                visible={filterOpen}
                selectedId={boardId}
                onSelect={setBoardId}
                onClose={() => setFilterOpen(false)}
            />
        </CommunityLayout>
    );
}
