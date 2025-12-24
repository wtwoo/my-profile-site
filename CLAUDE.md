# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 언어 및 커뮤니케이션 규칙

- **기본 응답 언어**: 한국어
- **코드 주석**: 한국어로 작성
- **커밋 메시지**: 한국어로 작성
- **문서화**: 한국어로 작성
- **변수명/함수명**: 영어 (코드 표준 준수)

---

## 프로젝트 개요

우원택의 안드로이드/풀스택 개발자 포트폴리오 웹사이트입니다. 순수 HTML5, CSS3(Tailwind CSS CDN), Vanilla JavaScript로 구성된 정적 사이트로, 반응형 디자인과 스크롤 애니메이션을 특징으로 합니다.

### 주요 특징
- **다크 테마**: 청록색(Cyan) 액센트 색상 (`#00D9FF`)
- **반응형 디자인**: 모바일, 태블릿, 데스크톱 모두 최적화
- **애니메이션**: Intersection Observer API를 활용한 스크롤 애니메이션
- **프로젝트 필터링**: 카테고리별 프로젝트 필터(All, Mobile, Web, Hybrid)
- **접근성**: WCAG 준수, 키보드 네비게이션 지원

---

## 프로젝트 구조

```
my-profile-site/
├── index.html                    # 메인 HTML 파일 (모든 콘텐츠 포함)
├── README.md                     # 프로젝트 설명서
├── ROADMAP.md                    # 개발 로드맵
├── DESIGN_CHANGES.md             # 디자인 변경 사항 기록
├── CLAUDE.md                     # 이 파일
├── assets/
│   ├── css/
│   │   └── style.css             # 커스텀 CSS (애니메이션, 다크테마 변수)
│   ├── js/
│   │   └── main.js               # JavaScript (상호작용, 애니메이션, 필터링)
│   └── images/
│       └── profile/              # 프로필 이미지 디렉토리
└── .gitignore
```

### 핵심 파일 역할

- **index.html**: Tailwind CSS CDN 사용, 8개 섹션(Nav, Hero, About, Tech Stack, Projects, Experience, Contact, Footer)
- **style.css**: CSS 변수(다크테마), 애니메이션 키프레임(@keyframes fadeInUp 등), 스크롤 애니메이션 클래스
- **main.js**: 모바일 메뉴, 스크롤 애니메이션, 네비게이션 하이라이트, 프로젝트 필터링

---

## 기술 스택

- **HTML5**: 시맨틱 마크업
- **CSS3**:
  - Tailwind CSS v3 (CDN: `https://cdn.tailwindcss.com`)
  - 커스텀 CSS 변수 및 애니메이션
- **JavaScript**: Vanilla ES6+
  - Intersection Observer API (스크롤 애니메이션)
  - DOM 조작 및 이벤트 핸들링
- **폰트**: Google Fonts (Inter, Noto Sans KR)
- **배포**: 정적 호스팅 (GitHub Pages, Vercel, Netlify 등)

---

## 개발 명령어

### 로컬 서버에서 실행

```bash
# Python 3
python -m http.server 8000

# 또는 Node.js http-server
npx http-server

# 또는 간단히 브라우저에서 index.html을 직접 열기
```

그 후 브라우저에서 `http://localhost:8000` 접속

### 배포

```bash
# GitHub Pages (권장 전략)
git add .
git commit -m "메시지"
git push origin main
# GitHub Settings → Pages → main branch 선택

# Vercel (CLI 필요)
npm install -g vercel
vercel

# Netlify (CLI 필요)
npm install -g netlify-cli
netlify deploy
```

---

## 디자인 시스템

### 컬러 팔레트 (Dark Theme)

CSS 변수 정의 위치: `assets/css/style.css:5-15`

| 용도 | 변수명 | 값 |
|------|--------|-----|
| Background | `--color-dark-bg` | `#0a0a0a` |
| Surface | `--color-dark-surface` | `#1a1a1a` |
| Border | `--color-dark-border` | `#2a2a2a` |
| Primary Accent | `--color-cyan-accent` | `#00D9FF` |
| Accent Hover | `--color-cyan-hover` | `#00C9EF` |
| Blue Accent | `--color-blue-accent` | `#3b82f6` |

### 타이포그래피

- **글꼴**: Inter (영문) + Noto Sans KR (한글)
- **제목 (H2)**: `text-4xl font-bold` (섹션 제목)
- **제목 (H3)**: `text-2xl font-semibold` (소제목)
- **본문**: `text-base` / `text-lg`

---

## 주요 JavaScript 함수 (assets/js/main.js)

각 함수는 `DOMContentLoaded` 이벤트에서 초기화됩니다.

### 모바일 메뉴 (main.js:5-22)
```javascript
// 해머버거 메뉴 토글 및 링크 클릭 시 자동 닫기
```

### 스크롤 애니메이션 (main.js:28-70)
```javascript
function initScrollAnimations()
// Intersection Observer를 사용한 뷰포트 진입 애니메이션
// 클래스: .fade-in-up, .scroll-fade-in, .scroll-slide-left, .scroll-slide-right
```

### 네비게이션 하이라이트 (main.js:76-107)
```javascript
function initNavHighlight()
// 현재 섹션에 해당하는 네비게이션 링크에 .active 클래스 추가
// 하이라이트 스타일: 하단 밑줄 + 청록색
```

### 프로젝트 필터링 (main.js:265-295)
```javascript
function initProjectFilter()
// 카테고리별 프로젝트 필터링 (All, Mobile, Web, Hybrid)
// HTML 속성: data-category="모바일|web|hybrid"
```

### 경력 펼치기/접기 (main.js:113-137)
```javascript
function initShowMoreButton()
// #hidden-experiences 요소의 표시/숨김 토글
```

### 호버 효과 (main.js:169-223)
```javascript
// initSkillCardHover(): 스킬 카드 호버
// initProjectCardHover(): 프로젝트 카드 호버
// initButtonHover(): 버튼 호버
// transform, box-shadow 동적 조정
```

---

## 콘텐츠 수정 가이드

### 개인 정보 수정 (index.html)

**이름 및 직책** (main.js 근처 검색):
```html
<h1>우원택</h1>
<div class="text-2xl sm:text-3xl font-semibold text-gray-700">
    <span class="text-blue-600">안드로이드 개발자</span>
</div>
```

**소개 텍스트**:
```html
<p class="text-lg text-gray-600 mb-8 leading-relaxed">
    2007년부터 현재까지 18년 이상의 개발 경험...
</p>
```

**연락처** (Contact Section):
```html
<a href="mailto:your-email@example.com">이메일</a>
<a href="tel:your-phone">전화</a>
<a href="https://github.com/your-username" target="_blank">GitHub</a>
```

### 프로젝트 추가

HTML에서 Projects Section 찾기:
```html
<div class="project-card fade-in-up" data-category="mobile">
    <h3>프로젝트 이름</h3>
    <p>설명</p>
    <div class="flex flex-wrap gap-2 mb-4">
        <span class="bg-cyan-accent/10 text-cyan-accent px-3 py-1 rounded-full text-sm">기술</span>
    </div>
    <a href="#">링크</a>
</div>
```

프로젝트 필터링 동작 필요시 `data-category` 속성 확인:
- `mobile`: 모바일 앱
- `web`: 웹사이트
- `hybrid`: 하이브리드 (백엔드 등)

### 경력 추가

Experience Section에 새 항목 추가:
```html
<div class="experience-item fade-in-up delay-100">
    <div class="flex items-start gap-4">
        <div class="flex-1">
            <h3 class="text-xl font-semibold text-white">직책</h3>
            <p class="text-cyan-accent">회사명</p>
            <p class="text-sm text-gray-400">2020.01 - 2023.12</p>
        </div>
    </div>
</div>
```

---

## CSS 커스터마이징

### 애니메이션 클래스

- `.fade-in-up`: 아래에서 위로 페이드인 (가장 자주 사용)
- `.scroll-fade-in`: 스크롤 시 페이드인
- `.scroll-slide-left`: 스크롤 시 좌측에서 슬라이드
- `.scroll-slide-right`: 스크롤 시 우측에서 슬라이드
- `.delay-100`, `.delay-200`, `.delay-300`: 애니메이션 지연

### 색상 변경

`assets/css/style.css` 상단에서 CSS 변수 수정:
```css
:root {
  --color-cyan-accent: #00D9FF;  /* 청록색 → 다른 색상으로 변경 */
}
```

Tailwind 클래스로도 오버라이드 가능:
```html
<button class="bg-blue-600 hover:bg-blue-700">...</button>
```

---

## 성능 최적화 팁

1. **이미지 최적화**: WebP 형식 권장 (PNG 폴백)
   - 프로필 이미지: `assets/images/profile/profile.webp`
   - 권장 크기: 800x800px, < 50KB

2. **Tailwind CDN**: 개발 환경에서 사용 중
   - 프로덕션: Tailwind CLI로 빌드하면 번들 크기 감소 가능

3. **스크롤 성능**: Intersection Observer 사용 (이미 구현)

---

## 접근성 (Accessibility)

- ✅ WCAG 색상 대비 기준 준수
- ✅ 시맨틱 HTML5 구조 (section, nav, main 등)
- ✅ 키보드 네비게이션 지원
- ✅ Focus 상태 스타일 (outline 포함)
- ✅ 모션 감소 설정 지원 (`prefers-reduced-motion`)

---

## 브라우저 호환성

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- 모던 JavaScript (ES6+) 및 CSS 변수 지원 필수

---

## 자주하는 작업

### 네비게이션 링크 추가
1. `index.html`의 `<nav>` 섹션 찾기
2. 새 `<a class="nav-link">` 추가
3. href에 섹션 ID 입력 (예: `#projects`)
4. 해당 섹션에 `id="projects"` 속성 추가
5. JavaScript가 자동으로 하이라이트 처리

### 스크롤 애니메이션 추가
```html
<!-- 아래 클래스 중 하나 또는 조합 사용 -->
<div class="fade-in-up delay-100">콘텐츠</div>
```

### 스타일 수정
- 기본 스타일: Tailwind CSS 클래스 사용 (index.html)
- 커스텀 스타일: `assets/css/style.css` 수정
- 호버 효과: JavaScript에서 동적 적용 또는 CSS 추가

---

## 주의사항

1. **Tailwind CDN 변경 금지**: 프로덕션 배포 시 성능 영향
2. **index.html 이름 변경 금지**: 정적 호스팅 진입점
3. **JavaScript 순서**: `DOMContentLoaded` 이후 함수 초기화
4. **프로젝트 필터링**: `data-category` 속성 꼭 확인
5. **이미지 경로**: 상대 경로 사용 (배포 환경 호환성)

---

## 참고 자료

- [Tailwind CSS 공식 문서](https://tailwindcss.com/docs)
- [MDN - Intersection Observer API](https://developer.mozilla.org/ko/docs/Web/API/Intersection_Observer_API)
- [웹 접근성 (WCAG 2.1)](https://www.w3.org/WAI/WCAG21/quickref/)
- [프로젝트 README.md](./README.md)
- [프로젝트 ROADMAP.md](./ROADMAP.md)
- [설계 변경 사항](./DESIGN_CHANGES.md)
