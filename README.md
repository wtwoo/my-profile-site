# 우원택 - 안드로이드 개발자 포트폴리오

> 18년 이상의 개발 경험을 보유한 안드로이드 개발자의 포트폴리오 웹사이트

## 🎯 프로젝트 소개

이 프로젝트는 HTML5, CSS3(Tailwind CSS), JavaScript를 사용하여 제작한 현대적이고 반응형의 개인 포트폴리오 웹사이트입니다. 사용자 경험을 최우선으로 고려하여 설계되었으며, 깔끔하고 전문적인 UI/UX를 제공합니다.

## ✨ 주요 특징

- **반응형 디자인**: 모바일, 태블릿, 데스크톱에서 완벽하게 작동
- **부드러운 애니메이션**: Intersection Observer를 활용한 스크롤 애니메이션
- **모던 UI/UX**: Tailwind CSS를 사용한 깔끔하고 전문적인 디자인
- **빠른 로딩 속도**: 최적화된 이미지와 효율적인 코드
- **접근성**: WCAG 준수 및 키보드 네비게이션 지원
- **SEO 최적화**: 시맨틱 HTML과 메타 태그

## 🏗️ 프로젝트 구조

```
my-profile-site/
├── index.html              # 메인 HTML 파일
├── README.md               # 프로젝트 설명서 (이 파일)
├── ROADMAP.md              # 개발 로드맵
├── assets/
│   ├── css/
│   │   └── style.css      # 커스텀 CSS 및 애니메이션
│   └── js/
│       └── main.js        # JavaScript 상호작용 및 애니메이션
└── .gitignore             # Git 무시 파일
```

## 📱 웹사이트 섹션

### 1. Navigation Bar
- 상단 고정 네비게이션
- 반응형 모바일 메뉴 (햄버거 메뉴)
- 활성 섹션 하이라이트

### 2. Hero Section
- 이름 및 직업 소개
- 타이핑 애니메이션
- 경험 연수 표시 (18+ Years)
- CTA 버튼 (연락하기, 포트폴리오 보기)

### 3. About Section
- 3개의 강점 카드
  - 전문성
  - 창의성
  - 품질

### 4. Tech Stack Section
- 프로그래밍 언어 (Java, Kotlin, Swift 등)
- 프레임워크 & 라이브러리 (Android, Compose, Spring Boot 등)
- 개발 도구 (Android Studio, Xcode, Git 등)
- 숙련도 표시

### 5. Projects Section
- 주요 프로젝트 카드
- 프로젝트 설명 및 기술 스택
- 외부 링크

### 6. Experience Section
- 타임라인 형식의 경력 사항
- 회사명, 기간, 직책, 업무 설명
- "경력 더 보기" 버튼으로 확장 가능

### 7. Contact Section
- 이메일 연락처
- 전화 번호
- GitHub 링크
- 그래디언트 배경

### 8. Footer
- 저작권 정보
- 빠른 링크
- 소셜 링크

## 🎨 디자인 가이드

### 컬러 팔레트

| 용도 | 색상 | Hex |
|------|------|-----|
| Primary | Indigo | #3B82F6 |
| Secondary | Emerald | #10B981 |
| Accent | Violet | #8B5CF6 |
| Background | White | #FFFFFF |
| Text Dark | Gray-900 | #111827 |
| Text Light | Gray-500 | #6B7280 |

### 타이포그래피

- **Font**: Noto Sans KR (Google Fonts)
- **Heading**: Bold, 큰 사이즈
- **Body**: Regular, 가독성 좋은 line-height
- **Sizes**:
  - H1: 3rem (48px)
  - H2: 2rem (32px)
  - H3: 1.5rem (24px)
  - Body: 1rem (16px)

## 🚀 시작하기

### 요구사항
- 모던 웹 브라우저 (Chrome, Firefox, Safari, Edge)
- 인터넷 연결 (CDN 리소스 로드)

### 설치 및 실행

1. **파일 다운로드 또는 클론**
```bash
git clone https://github.com/yourusername/my-profile-site.git
cd my-profile-site
```

2. **로컬 서버에서 실행** (선택사항)
```bash
# Python 3
python -m http.server 8000

# 또는 Node.js http-server
npx http-server
```

3. **브라우저에서 열기**
```
http://localhost:8000
```

또는 `index.html` 파일을 직접 브라우저에서 열기

## 🔧 커스터마이징

### 개인 정보 수정

`index.html` 파일의 다음 부분을 수정하세요:

#### 기본 정보
```html
<!-- Hero Section -->
<h1 class="text-5xl sm:text-6xl font-bold text-gray-900 mb-4">
    우원택  <!-- 이름 변경 -->
</h1>
<div class="text-2xl sm:text-3xl font-semibold text-gray-700">
    <span class="text-blue-600">안드로이드 개발자</span>  <!-- 직업 변경 -->
</div>
```

#### 소개 텍스트
```html
<p class="text-lg text-gray-600 mb-8 leading-relaxed">
    2007년부터 현재까지 18년 이상의 개발 경험을 보유하고 있습니다...
    <!-- 여기를 수정 -->
</p>
```

#### 프로젝트 추가
```html
<!-- Project Card 추가 -->
<div class="fade-in-up project-card ...">
    <!-- 프로젝트 정보 -->
</div>
```

#### 경력 추가
```html
<!-- Experience Item 추가 -->
<div class="fade-in-up experience-item ...">
    <!-- 경력 정보 -->
</div>
```

#### 연락처 수정
```html
<!-- Contact Section -->
<a href="mailto:your-email@example.com">이메일</a>
<a href="tel:your-phone">전화</a>
<a href="https://github.com/yourusername" target="_blank">GitHub</a>
```

### 스타일 커스터마이징

`assets/css/style.css` 파일을 수정하여 스타일을 변경할 수 있습니다.

## 🎬 애니메이션 및 상호작용

### 포함된 애니메이션
- **Fade In Up**: 요소가 아래에서 위로 페이드인
- **Scale In**: 요소가 확대되며 나타남
- **Slide In**: 요소가 옆에서 슬라이드인
- **Float**: 부드러운 위아래 이동
- **Gradient Shift**: 그래디언트 색상 변화

### 포함된 상호작용
- **모바일 메뉴 토글**: 햄버거 메뉴 열기/닫기
- **네비게이션 하이라이트**: 현재 섹션 강조
- **스크롤 애니메이션**: 요소가 화면에 들어올 때 애니메이션 실행
- **호버 효과**: 카드, 버튼, 링크의 호버 효과

## 📊 성능 최적화

- **Tailwind CSS CDN**: 빌드 없이 빠른 로드
- **Intersection Observer**: 효율적인 스크롤 애니메이션
- **이미지 최적화**: 플레이스홀더로 시작, 필요시 압축
- **CSS/JS 최소화**: 프로덕션 환경에서 압축 권장

## 🌐 배포

### GitHub Pages
```bash
git add .
git commit -m "Deploy portfolio"
git push origin main

# GitHub Settings → Pages → main branch 선택
```

### Vercel
```bash
npm install -g vercel
vercel
```

### Netlify
1. Netlify 대시보드에서 "New site from Git" 선택
2. 저장소 연결
3. 배포

## ♿ 접근성

- ✅ 시맨틱 HTML5 구조
- ✅ WCAG 색상 대비 기준 준수
- ✅ 키보드 네비게이션 지원
- ✅ Focus 상태 표시
- ✅ 모션 감소 설정 지원

## 📈 SEO

- ✅ 메타 태그 (title, description, keywords)
- ✅ Open Graph 태그
- ✅ 시맨틱 HTML 마크업
- ✅ 모바일 반응형 설계
- ✅ 빠른 페이지 로드

## 🐛 문제 해결

### 애니메이션이 작동하지 않을 때
1. 브라우저의 개발자 도구(F12)를 열어 콘솔에서 에러 확인
2. `assets/js/main.js`가 올바르게 로드되었는지 확인
3. `assets/css/style.css`가 올바르게 로드되었는지 확인

### 모바일 메뉴가 작동하지 않을 때
1. `index.html`의 `id` 속성들이 올바른지 확인
2. JavaScript 콘솔에서 에러 메시지 확인

### Tailwind CSS가 적용되지 않을 때
1. CDN 링크가 올바른지 확인
2. 브라우저 캐시 삭제 후 새로고침

## 📝 라이센스

이 프로젝트는 개인 포트폴리오 프로젝트입니다. 자유롭게 수정하여 사용할 수 있습니다.

## 🤝 기여

버그 리포트나 개선 제안이 있으시면 이슈를 등록해주세요.

## 📞 연락처

- **이메일**: [이메일 주소]
- **GitHub**: [GitHub 프로필]
- **포트폴리오**: [배포된 웹사이트 URL]

---

**제작자**: 우원택
**제작일**: 2025년 12월 20일
**라스트 업데이트**: 2025년 12월 20일

## 📚 참고 자료

- [Tailwind CSS 공식 문서](https://tailwindcss.com/docs)
- [MDN Web Docs - Intersection Observer API](https://developer.mozilla.org/ko/docs/Web/API/Intersection_Observer_API)
- [Google Fonts](https://fonts.google.com/)
- [Web Accessibility 가이드](https://www.w3.org/WAI/WCAG21/quickref/)

---

**Happy Coding! 🎉**
