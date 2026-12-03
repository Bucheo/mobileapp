/**
 * NESTEP 모바일 디자인 토큰 (screenshots/ 시안에서 실측한 값)
 * - tailwind.config.js 의 colors 로 등록되어 className 에서 사용합니다. (예: bg-brand, text-ink)
 * - 아이콘 color 처럼 className 을 쓸 수 없는 곳은 이 파일을 직접 import 합니다.
 */
const colors = {
    surface: '#FFFFFF', // 공용 화면·헤더·하단 바·카드 배경
    danger: '#BA4438', // 오류·응급 안내
    'map-delivery': '#00A98F', // 분만 가능 병원
    'map-nestep': '#3C79C8', // NESTEP 의료진 소속 병원
    'map-both': '#907EFF', // 두 조건 모두 충족
    ink: '#292E31', // 제목, 본문
    body: '#555B60', // 상세 본문, 댓글 본문
    muted: '#949BA1', // 작성자, 보조 설명
    faint: '#AEB4B9', // 시간, 조회수, 카운트
    disabled: '#C6CACE', // 비활성 버튼
    placeholder: '#949698', // 입력창 placeholder
    brand: '#13CDA6',
    'brand-deep': '#009C80',
    mint: '#E1F9F1',
    'mint-soft': '#E5F8F2',
    field: '#F1F3F5', // 검색창, 태그 배경
    thumb: '#F0F2F4', // 이미지 자리표시
    promo: '#E0E4E8', // 기획전 이미지 자리표시
    'promo-shade': '#6D7072',
    line: '#F1F2F4', // 구분선
    'line-strong': '#E9EDF0', // 헤더, 하단 바 구분선
    outline: '#E5E7EA', // 칩, 입력창 테두리
    handle: '#E2E5E8', // 바텀시트 핸들
    switch: '#CBD0D5', // 꺼진 스위치
    quote: '#FFF7D0',
    'quote-title': '#80621B',
    'quote-text': '#8C7E4E',
    sun: '#FFB800',
    banner: '#FFE743',
    like: '#FF708A',
    avatar: '#FFE8F3', // 댓글 프로필 배경
    tool: '#6C8490', // 에디터 툴바 아이콘
    sticker: '#E8B400',
    scrim: 'rgba(0,0,0,0.45)',
    canvas: '#F5F6F7', // 태블릿·PC 에서 화면 바깥 배경
};

/** 태블릿·PC 에서 콘텐츠 열의 최대 너비 */
const layout = { maxWidth: 640 };

module.exports = { colors, layout };
