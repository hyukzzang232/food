/*
 * 음식 데이터 — 메뉴 추천과 이상형 월드컵이 같이 사용해요.
 * 음식을 추가하거나 고칠 때는 이 파일만 수정하면 돼요.
 *
 * name    : 음식 이름
 * emoji   : 화면에 보여줄 이모지
 * cuisine : '한식' | '중식' | '일식' | '양식'
 * type    : '밥' | '면' | '국물'
 * with    : 어울리는 상황 (여러 개 가능) '혼밥' | '친목' | '데이트'
 * price   : 1인 가격대 (여러 개 가능)
 *           1 = 만원 이하, 2 = 만원~만오천원, 3 = 만오천원 이상
 *
 * 예시:
 * { name: '김치찌개', emoji: '🍲', cuisine: '한식', type: '국물', with: ['혼밥', '친목'], price: [1] },
 */
const FOODS = [
  // ===== 한식 (팀원 1) =====
  // 👉 여기에 한식 음식을 추가해요

  // ===== 중식 (팀원 1) =====
  // 👉 여기에 중식 음식을 추가해요

  // ===== 일식 (팀원 2) =====
    { name: '규동', emoji: '🍚', cuisine: '일식', type: '밥', with: ['혼밥'], price: [1] },
  { name: '가츠동', emoji: '🍱', cuisine: '일식', type: '밥', with: ['혼밥'], price: [1] },
  { name: '오야코동', emoji: '🥚', cuisine: '일식', type: '밥', with: ['혼밥'], price: [1] },
  { name: '카레라이스', emoji: '🍛', cuisine: '일식', type: '밥', with: ['혼밥', '친목'], price: [1] },
  { name: '돈카츠', emoji: '🐷', cuisine: '일식', type: '밥', with: ['혼밥', '친목', '데이트'], price: [1, 2] },
  { name: '카이센동', emoji: '🐟', cuisine: '일식', type: '밥', with: ['혼밥', '데이트'], price: [2, 3] },
  { name: '초밥', emoji: '🍣', cuisine: '일식', type: '밥', with: ['친목', '데이트'], price: [2, 3] },
  { name: '장어덮밥', emoji: '🐍', cuisine: '일식', type: '밥', with: ['데이트'], price: [3] },
  { name: '오마카세', emoji: '🍣', cuisine: '일식', type: '밥', with: ['데이트'], price: [3] },
  { name: '우동', emoji: '🍜', cuisine: '일식', type: '면', with: ['혼밥'], price: [1] },
  { name: '야키소바', emoji: '🥢', cuisine: '일식', type: '면', with: ['혼밥', '친목'], price: [1] },
  { name: '라멘', emoji: '🍜', cuisine: '일식', type: '면', with: ['혼밥', '친목', '데이트'], price: [1, 2] },
  { name: '소바', emoji: '🥢', cuisine: '일식', type: '면', with: ['혼밥', '데이트'], price: [1, 2] },
  { name: '츠케멘', emoji: '🍜', cuisine: '일식', type: '면', with: ['혼밥'], price: [2] },
  { name: '냉우동 + 튀김 세트', emoji: '🍤', cuisine: '일식', type: '면', with: ['데이트', '친목'], price: [2] },
  { name: '미소시루 정식', emoji: '🥣', cuisine: '일식', type: '국물', with: ['혼밥'], price: [1] },
  { name: '오뎅탕', emoji: '🍢', cuisine: '일식', type: '국물', with: ['친목', '데이트'], price: [2] },
  { name: '샤브샤브', emoji: '🫕', cuisine: '일식', type: '국물', with: ['친목', '데이트'], price: [2, 3] },
  { name: '스키야키', emoji: '🥘', cuisine: '일식', type: '국물', with: ['데이트', '친목'], price: [3] },
  { name: '모츠나베', emoji: '🍲', cuisine: '일식', type: '국물', with: ['친목'], price: [3] },


  // ===== 양식 (팀원 2) =====
    { name: '오므라이스', emoji: '🍳', cuisine: '양식', type: '밥', with: ['혼밥'], price: [1] },
  { name: '함박스테이크', emoji: '🍔', cuisine: '양식', type: '밥', with: ['혼밥', '데이트'], price: [1, 2] },
  { name: '크림 리조또', emoji: '🍚', cuisine: '양식', type: '밥', with: ['친목', '데이트'], price: [2, 3] },
  { name: '빠에야', emoji: '🥘', cuisine: '양식', type: '밥', with: ['친목', '데이트'], price: [3] },
  { name: '스테이크 정식', emoji: '🥩', cuisine: '양식', type: '밥', with: ['데이트'], price: [3] },
  { name: '알리오 올리오', emoji: '🧄', cuisine: '양식', type: '면', with: ['혼밥', '데이트'], price: [1, 2] },
  { name: '미트볼 스파게티', emoji: '🍝', cuisine: '양식', type: '면', with: ['혼밥', '친목'], price: [1, 2] },
  { name: '토마토 파스타', emoji: '🍅', cuisine: '양식', type: '면', with: ['혼밥', '데이트'], price: [2] },
  { name: '크림 파스타', emoji: '🍝', cuisine: '양식', type: '면', with: ['친목', '데이트'], price: [2] },
  { name: '카르보나라', emoji: '🥓', cuisine: '양식', type: '면', with: ['혼밥', '친목', '데이트'], price: [2] },
  { name: '봉골레 파스타', emoji: '🐚', cuisine: '양식', type: '면', with: ['데이트'], price: [2, 3] },
  { name: '트러플 크림 파스타', emoji: '🍄', cuisine: '양식', type: '면', with: ['데이트'], price: [3] },
  { name: '로제 해산물 파스타', emoji: '🦐', cuisine: '양식', type: '면', with: ['친목', '데이트'], price: [3] },
  { name: '양송이 수프 + 빵', emoji: '🥣', cuisine: '양식', type: '국물', with: ['혼밥'], price: [1] },
  { name: '클램 차우더', emoji: '🥣', cuisine: '양식', type: '국물', with: ['혼밥', '데이트'], price: [2] },
  { name: '굴라시', emoji: '🍲', cuisine: '양식', type: '국물', with: ['친목'], price: [2] },
  { name: '비프 스튜', emoji: '🥘', cuisine: '양식', type: '국물', with: ['친목', '데이트'], price: [2, 3] },
  { name: '부야베스', emoji: '🦞', cuisine: '양식', type: '국물', with: ['데이트'], price: [3] },

];
