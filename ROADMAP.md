# 안드로이드 개발자 프로필 웹사이트 - 개발 로드맵

## 📋 프로젝트 개요
우원택의 안드로이드 개발자 프로필을 소개하는 모던한 포트폴리오 웹사이트입니다.
HTML5, CSS3, JavaScript, Tailwind CSS를 사용하여 반응형 디자인과 애니메이션 효과를 구현합니다.

---

## 🎯 프로젝트 목표

### Primary Goals
- ✅ 전문적이고 모던한 포트폴리오 웹사이트 개발
- ✅ 반응형 디자인 (모바일, 태블릿, 데스크톱)
- ✅ 부드러운 애니메이션과 인터랙션
- ✅ 빠른 로딩 속도와 좋은 성능

### Secondary Goals
- ✅ SEO 최적화 (메타 태그, 시맨틱 HTML)
- ✅ 접근성 개선 (WCAG 준수)
- ✅ 쉬운 유지보수 및 커스터마이징

---

## 🏗️ 프로젝트 구조

```
my-profile-site/
├── index.html              # 메인 HTML 파일
├── ROADMAP.md              # 개발 로드맵 (이 파일)
├── README.md               # 프로젝트 설명서
├── assets/
│   ├── css/
│   │   └── style.css      # 커스텀 CSS (애니메이션, 변수 등)
│   └── js/
│       └── main.js        # JavaScript (상호작용, 스크롤 애니메이션)
└── .gitignore             # Git 무시 파일
```

---

## 📱 웹사이트 섹션 구성

### 1️⃣ Navigation Bar
- 로고 / 이름
- 네비게이션 링크 (About, Skills, Projects, Experience, Contact)
- 모바일: 햄버거 메뉴
- 위치: 상단 고정 또는 스크롤

### 2️⃣ Hero Section
- 배경: 그래디언트 또는 패턴
- 이름: "우원택"
- 직업: "안드로이드 개발자"
- 간단한 소개 문구
- CTA 버튼 (포트폴리오 보기 / 연락하기)
- 타이핑 애니메이션 효과

### 3️⃣ About Section
- 자기소개 (2-3줄)
- 프로필 이미지 (원형 또는 정사각형)
- 주요 특징/강점 (불릿 포인트)
- 페이드인 애니메이션

### 4️⃣ Tech Stack Section
- 제목: "기술 스택"
- 그리드 레이아웃
- 각 기술: 아이콘 + 이름
- 카테고리 분류 (예: Language, Framework, Tools)
- 호버 시 스케일 및 그림자 효과

### 5️⃣ Projects / Portfolio Section
- 제목: "주요 프로젝트"
- 프로젝트 카드 그리드 (2~3열)
  - 프로젝트 이미지 (플레이스홀더 또는 스크린샷)
  - 프로젝트 제목
  - 간단한 설명 (1-2줄)
  - 사용 기술 (배지 형태)
  - GitHub / 링크 버튼
- 카드 호버 애니메이션 (확대, 그림자)

### 6️⃣ Experience Section
- 제목: "경력 사항"
- 타임라인 디자인
  - 회사명 / 기관명
  - 기간 (연월 ~ 연월)
  - 직책 / 직무
  - 주요 업무 (불릿 포인트)
- 스크롤 시 순차 애니메이션

### 7️⃣ Contact Section
- 제목: "연락처"
- 이메일 주소 (클릭 가능한 링크)
- GitHub 프로필 링크
- 소셜 미디어 (선택)
- 문의 버튼
- 배경: 강조 색상 또는 그래디언트

### 8️⃣ Footer
- 저작권 표기
- 개발 정보
- 간단한 링크들

---

## 🎨 디자인 가이드

### 컬러 스킴
- **Primary Color**: `#3B82F6` (Indigo-500) - 전문성
- **Secondary Color**: `#10B981` (Emerald-500) - 신뢰
- **Accent Color**: `#8B5CF6` (Violet-500) - 강조
- **Background**: `#FFFFFF` (White)
- **Text Dark**: `#111827` (Gray-900)
- **Text Light**: `#6B7280` (Gray-500)
- **Gradient**: `from-indigo-500 to-purple-600` (모던함)

### 타이포그래피
- **Font Family**:
  - Primary: Pretendard (구글 폰트), fallback: -apple-system, BlinkMacSystemFont
  - Monospace: 'Fira Code' (코드)
- **Sizes**:
  - H1: 3rem (48px) - 제목
  - H2: 2rem (32px) - 섹션 제목
  - H3: 1.5rem (24px) - 소제목
  - Body: 1rem (16px) - 본문
  - Small: 0.875rem (14px) - 보조 텍스트

### 레이아웃
- **Max Width**: 1280px (max-w-7xl)
- **Padding**:
  - Sections: `py-16` (모바일) ~ `py-24` (데스크톱)
  - Container: `px-4` ~ `px-6`
- **Gap**:
  - Items: `gap-6` ~ `gap-8`
  - Sections: `space-y-12` ~ `space-y-20`

### 애니메이션
- **Duration**: 300ms ~ 500ms
- **Easing**: cubic-bezier(0.4, 0, 0.2, 1) (ease-in-out)
- **Effects**:
  - Fade In: opacity 0 → 1
  - Slide Up: translateY(20px) → 0
  - Scale: scale(0.95) → 1
  - Shadow: shadow-none → shadow-lg

---

## 🔧 기술 스택

### Frontend
- **HTML5**: 시맨틱 마크업
- **CSS3**: Tailwind CSS v3 (CDN)
- **JavaScript (Vanilla ES6+)**:
  - Intersection Observer API (스크롤 애니메이션)
  - DOM 조작
  - 이벤트 핸들링

### Tools & Libraries
- **Tailwind CSS**: CDN 버전 (빌드 필요 없음)
- **Google Fonts**: Pretendard, Inter
- **Icons**: Heroicons (SVG) 또는 Font Awesome

### Optimization
- **Performance**:
  - 이미지 최적화
  - 지연 로딩
  - CSS/JS 미니피케이션
- **SEO**:
  - Open Graph 메타 태그
  - Structured Data (JSON-LD)
  - Mobile-first 디자인

---

## 📝 개발 체크리스트

### Phase 1: 초기 설정
- [x] 프로젝트 디렉토리 구조 생성
- [ ] ROADMAP.md 작성
- [ ] README.md 작성
- [ ] .gitignore 파일 생성

### Phase 2: 기본 구조
- [ ] index.html 생성
  - [ ] HTML5 보일러플레이트
  - [ ] Tailwind CSS CDN 추가
  - [ ] 메타 태그 설정
  - [ ] 기본 섹션 마크업
- [ ] assets/css/style.css 생성
  - [ ] CSS 변수 정의
  - [ ] 애니메이션 키프레임
  - [ ] 커스텀 클래스
- [ ] assets/js/main.js 생성
  - [ ] 기본 구조

### Phase 3: 섹션별 구현
- [ ] Navigation Bar
  - [ ] 구조 및 스타일
  - [ ] 모바일 메뉴
  - [ ] 스크롤 시 동작
- [ ] Hero Section
  - [ ] 배경 설정
  - [ ] 컨텐츠 배치
  - [ ] 타이핑 애니메이션
  - [ ] CTA 버튼
- [ ] About Section
  - [ ] 프로필 이미지
  - [ ] 소개 텍스트
  - [ ] 강점 섹션
  - [ ] 애니메이션
- [ ] Tech Stack Section
  - [ ] 그리드 레이아웃
  - [ ] 기술 배지
  - [ ] 호버 효과
- [ ] Projects Section
  - [ ] 카드 컴포넌트
  - [ ] 프로젝트 데이터
  - [ ] 필터링 (선택)
  - [ ] 애니메이션
- [ ] Experience Section
  - [ ] 타임라인 구조
  - [ ] 경력 항목
  - [ ] 반응형 레이아웃
- [ ] Contact Section
  - [ ] 연락처 정보
  - [ ] 소셜 링크
  - [ ] 스타일링
- [ ] Footer
  - [ ] 저작권
  - [ ] 링크

### Phase 4: 상호작용 및 애니메이션
- [ ] Intersection Observer 구현
- [ ] 스크롤 애니메이션
  - [ ] 페이드인
  - [ ] 슬라이드업
  - [ ] 스태거 효과
- [ ] 네비게이션 상호작용
  - [ ] 네비게이션 활성화 표시
  - [ ] 스무스 스크롤
- [ ] 호버 효과
  - [ ] 버튼 호버
  - [ ] 카드 호버
  - [ ] 링크 호버

### Phase 5: 반응형 최적화
- [ ] 모바일 (< 640px)
  - [ ] 레이아웃 테스트
  - [ ] 터치 UI 최적화
  - [ ] 메뉴 조정
- [ ] 태블릿 (640px ~ 1024px)
  - [ ] 레이아웃 테스트
  - [ ] 간격 조정
- [ ] 데스크톱 (> 1024px)
  - [ ] 레이아웃 테스트
  - [ ] 최대 너비 적용

### Phase 6: 최종 검토
- [ ] 브라우저 호환성 테스트
  - [ ] Chrome, Firefox, Safari, Edge
- [ ] 성능 최적화
  - [ ] 페이지 로드 시간
  - [ ] 이미지 최적화
  - [ ] CSS/JS 압축
- [ ] 접근성 검사
  - [ ] 색상 대비
  - [ ] 키보드 네비게이션
  - [ ] 스크린 리더
- [ ] SEO 검토
  - [ ] 메타 태그
  - [ ] 구조화된 데이터
  - [ ] 사이트맵

### Phase 7: 배포
- [ ] GitHub 저장소 생성
- [ ] 배포 선택
  - [ ] GitHub Pages
  - [ ] Vercel
  - [ ] Netlify
- [ ] 배포 테스트
- [ ] 도메인 연결 (선택)

---

## 🚀 배포 옵션

### 1. GitHub Pages (무료)
```bash
# 저장소 설정
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/username/my-profile-site.git
git push -u origin main

# Settings → Pages → Main branch 선택
# 배포 URL: https://username.github.io/my-profile-site
```

### 2. Vercel (무료, 권장)
```bash
# 간단한 배포 (Vercel CLI)
npm install -g vercel
vercel
```

### 3. Netlify (무료)
- Netlify 대시보드에서 드래그 앤 드롭 배포
- 또는 CLI: `npm install -g netlify-cli && netlify deploy`

---

## 📊 예상 성능 목표

- **Lighthouse Score**: 90+ (전체 카테고리)
- **페이지 로드 시간**: < 2초
- **번들 크기**: < 200KB (압축 후)

---

## 🔄 유지보수 및 업데이트

### 자주 업데이트되는 부분
- `index.html`의 프로젝트 데이터
- `index.html`의 경력 사항
- 연락처 정보

### 컨텐츠 업데이트 가이드
1. `index.html` 파일 열기
2. 데이터 섹션 찾기 (주석으로 표시됨)
3. 내용 수정
4. 브라우저에서 확인
5. Git 커밋 및 푸시

---

## 📚 참고 자료

- [Tailwind CSS 문서](https://tailwindcss.com/docs)
- [Intersection Observer API](https://developer.mozilla.org/ko/docs/Web/API/Intersection_Observer_API)
- [Google Fonts](https://fonts.google.com/)
- [Heroicons](https://heroicons.com/)
- [Web Accessibility (WCAG)](https://www.w3.org/WAI/WCAG21/quickref/)

---

## 📞 문의 및 지원

- 이메일: [이메일 주소]
- GitHub: [GitHub 프로필]
- 웹사이트: [배포된 URL]

---

**마지막 업데이트**: 2025년 12월 20일
**상태**: 개발 중
**진행률**: 계획 단계 → 구현 중
