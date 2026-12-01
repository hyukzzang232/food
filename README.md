# 오늘 뭐 먹지? 🍽️

> 메뉴 고민을 덜어주는 웹사이트 — 조건에 맞는 메뉴 랜덤 추천 + 음식 이상형 월드컵

- 🌐 **사이트:** https://hyukzzang232.github.io/food/
- 📦 **저장소:** https://github.com/hyukzzang232/food

## 1. 프로젝트 소개

매일 반복되는 "오늘 뭐 먹지?" 고민을 해결하기 위해 만든 사이트입니다.

### 🎲 메뉴 추천
4가지 조건을 고르면 맞는 메뉴 중 하나를 랜덤으로 추천합니다.

1. 종류: 한식 / 중식 / 일식 / 양식
2. 형태: 밥 / 면 / 국물
3. 누구와: 혼밥 / 친목 / 데이트
4. 지갑 사정: 만원 이하 / 만원~만오천원 / 만오천원 이상

### 🏆 음식 이상형 월드컵
8강 / 16강 / 32강 중 골라서 두 음식 중 하나를 계속 고르면, 마지막 1등이 오늘의 메뉴가 됩니다.

## 2. 페이지 구성

| 페이지 | 주소 | 설명 |
|--------|------|------|
| 첫 화면 | `/` | 두 기능으로 가는 카드 |
| 메뉴 추천 | `/recommend` | 4가지 질문 → 랜덤 추천 |
| 이상형 월드컵 | `/worldcup` | 토너먼트로 메뉴 고르기 |
| 소개 | `/aboutme` | 사이트 및 팀원 소개 |

## 3. 사용 기술

| 구분 | 사용한 것 |
|------|----------|
| 배포 | GitHub Pages |
| 사이트 생성 | Jekyll |
| 테마 (오픈소스) | [Beautiful Jekyll](https://github.com/daattali/beautiful-jekyll) — `remote_theme`로 적용 |
| 라이브러리 (오픈소스) | [canvas-confetti](https://github.com/catdad/canvas-confetti) — 월드컵 우승 축하 효과 |
| 기능 구현 | HTML, CSS, JavaScript |

## 4. 폴더 구조

```
food/
├── _config.yml          # 사이트 설정 (제목, 테마, 메뉴, 색상)
├── index.md             # 첫 화면
├── recommend.html       # 메뉴 추천 페이지
├── worldcup.html        # 이상형 월드컵 페이지
├── aboutme.md           # 소개 페이지
├── assets/
│   ├── js/
│   │   ├── foods.js     # 음식 데이터 (두 기능이 같이 사용)
│   │   ├── recommend.js # 메뉴 추천 로직
│   │   └── worldcup.js  # 월드컵 로직
│   └── css/
│       └── food.css     # 디자인
├── .github/             # Issue / PR 템플릿
├── LICENSE              # MIT 라이선스
└── .gitignore
```

## 5. 팀원 및 역할

| 이름 | 역할 | 주요 작업 |
|------|------|----------|
| [hyukzzang232](https://github.com/hyukzzang232) | 팀장 | 저장소 설정, 테마, 첫 화면, README, Issue 관리 |
| 팀원 1 | 데이터 | 음식 데이터 (한식, 중식) |
| 팀원 2 | 데이터 · 디자인 | 음식 데이터 (일식, 양식), 전체 디자인 |
| 팀원 3 | 기능 | 메뉴 추천 |
| 팀원 4 | 기능 | 음식 이상형 월드컵 |

## 6. GitHub 활동 요약

<!-- 마감 전에 팀장이 정리해요 -->
- 작업 방식: Issue 등록 → branch에서 작업 → PR → 다른 팀원 리뷰 → merge
- Commit 규칙: `feat:` 기능, `fix:` 수정, `style:` 디자인, `docs:` 문서, `chore:` 설정
- 통계: (작성 예정)

## 7. 회고

### hyukzzang232 (팀장)
작성 예정

### 팀원 1
작성 예정

### 팀원 2
작성 예정

### 팀원 3
작성 예정

### 팀원 4
작성 예정

## 8. 라이선스

[MIT License](LICENSE)
