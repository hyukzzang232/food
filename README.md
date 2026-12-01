# 오늘 뭐 먹지? 🍽️

메뉴 고민을 덜어주는 웹사이트입니다.

- 사이트 주소: https://hyukzzang232.github.io/food/
- 테마: [Beautiful Jekyll](https://github.com/daattali/beautiful-jekyll) (`remote_theme`로 적용)

## 기능

### 🎲 메뉴 추천
4가지 조건을 고르면 맞는 메뉴 중 하나를 랜덤으로 추천합니다.

1. 종류: 한식 / 중식 / 일식 / 양식
2. 형태: 밥 / 면 / 국물
3. 누구와: 혼밥 / 친목 / 데이트
4. 지갑 사정: 만원 이하 / 만원~만오천원 / 만오천원 이상

### 🏆 음식 이상형 월드컵
8강 / 16강 / 32강 중 골라서 두 음식 중 하나를 계속 고르면, 마지막 1등이 오늘의 메뉴가 됩니다.

## 파일 구조

| 파일 | 역할 |
|------|------|
| `_config.yml` | 사이트 제목, 테마, 메뉴, 색상 |
| `index.md` | 첫 화면 |
| `recommend.html` | 메뉴 추천 페이지 |
| `worldcup.html` | 이상형 월드컵 페이지 |
| `aboutme.md` | 소개 페이지 |
| `assets/js/foods.js` | 음식 데이터 (두 기능이 같이 사용) |
| `assets/js/recommend.js` | 메뉴 추천 로직 |
| `assets/js/worldcup.js` | 월드컵 로직 |
| `assets/css/food.css` | 디자인 |

## 음식 추가하는 법

`assets/js/foods.js`에 한 줄을 추가하면 두 기능에 모두 반영됩니다.

```js
{ name: '떡국', emoji: '🥣', cuisine: '한식', type: '국물', with: ['혼밥', '친목'], price: [1] },
```

- `price`: 1 = 만원 이하, 2 = 만원~만오천원, 3 = 만오천원 이상
