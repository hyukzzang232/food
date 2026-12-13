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
  { name: '김치찌개', emoji: '🍲', cuisine: '한식', type: '국물', with: ['혼밥', '친목'], price: [1] },
  { name: '된장찌개', emoji: '🍲', cuisine: '한식', type: '국물', with: ['혼밥', '친목'], price: [1] },
  { name: '순두부찌개', emoji: '🌶️', cuisine: '한식', type: '국물', with: ['혼밥', '친목', '데이트'], price: [1] },
  { name: '돼지국밥', emoji: '🍲', cuisine: '한식', type: '국물', with: ['혼밥', '친목'], price: [1] },
  { name: '설렁탕', emoji: '🥣', cuisine: '한식', type: '국물', with: ['혼밥'], price: [1, 2] },
  { name: '부대찌개', emoji: '🍲', cuisine: '한식', type: '국물', with: ['친목', '데이트'], price: [1, 2] },
  { name: '갈비탕', emoji: '🍖', cuisine: '한식', type: '국물', with: ['혼밥', '데이트'], price: [2] },
  { name: '삼계탕', emoji: '🐔', cuisine: '한식', type: '국물', with: ['혼밥', '데이트'], price: [2, 3] },
  { name: '감자탕', emoji: '🥔', cuisine: '한식', type: '국물', with: ['친목'], price: [2, 3] },
  { name: '해물탕', emoji: '🦀', cuisine: '한식', type: '국물', with: ['친목', '데이트'], price: [3] },
  { name: '곱창전골', emoji: '🥘', cuisine: '한식', type: '국물', with: ['친목', '데이트'], price: [3] },

  // ===== 중식 (팀원 1) =====
  // 👉 여기에 중식 음식을 추가해요

  // ===== 일식 (팀원 2) =====
  // 👉 여기에 일식 음식을 추가해요

  // ===== 양식 (팀원 2) =====
  // 👉 여기에 양식 음식을 추가해요
];
