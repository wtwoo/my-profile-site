// ==========================================
// 모바일 메뉴 토글
// ==========================================

document.addEventListener('DOMContentLoaded', function() {
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');

    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', function() {
            mobileMenu.classList.toggle('hidden');
        });

        // 메뉴 항목 클릭 시 메뉴 닫기
        const menuLinks = mobileMenu.querySelectorAll('a');
        menuLinks.forEach(link => {
            link.addEventListener('click', function() {
                mobileMenu.classList.add('hidden');
            });
        });
    }
});

// ==========================================
// 스크롤 애니메이션 (Intersection Observer)
// ==========================================

function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // 페이드인 업 애니메이션
                if (entry.target.classList.contains('fade-in-up')) {
                    entry.target.style.animation = 'fadeInUp 0.8s ease-out forwards';
                    entry.target.style.opacity = '1';
                }

                // 기타 스크롤 애니메이션
                if (entry.target.classList.contains('scroll-fade-in')) {
                    entry.target.classList.add('visible');
                }

                if (entry.target.classList.contains('scroll-slide-left')) {
                    entry.target.classList.add('visible');
                }

                if (entry.target.classList.contains('scroll-slide-right')) {
                    entry.target.classList.add('visible');
                }

                // 한 번만 애니메이션 실행
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // 모든 애니메이션 가능한 요소 관찰
    const animatedElements = document.querySelectorAll(
        '.fade-in-up, .scroll-fade-in, .scroll-slide-left, .scroll-slide-right'
    );

    animatedElements.forEach(element => {
        observer.observe(element);
    });
}

// ==========================================
// 네비게이션 하이라이트
// ==========================================

function initNavHighlight() {
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section[id]');

    const observerOptions = {
        threshold: 0.3,
        rootMargin: '-50% 0px -50% 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');

                // 모든 링크에서 활성화 제거
                navLinks.forEach(link => {
                    link.classList.remove('active');
                });

                // 현재 섹션에 해당하는 링크 활성화
                const activeLink = document.querySelector(`.nav-link[href="#${id}"]`);
                if (activeLink) {
                    activeLink.classList.add('active');
                }
            }
        });
    }, observerOptions);

    sections.forEach(section => {
        observer.observe(section);
    });
}

// ==========================================
// 경력 더 보기 버튼
// ==========================================

function initShowMoreButton() {
    const showMoreBtn = document.getElementById('show-more-exp');
    const hiddenExperiences = document.getElementById('hidden-experiences');

    if (showMoreBtn && hiddenExperiences) {
        showMoreBtn.addEventListener('click', function() {
            const isHidden = hiddenExperiences.classList.contains('hidden');

            if (isHidden) {
                hiddenExperiences.classList.remove('hidden');
                showMoreBtn.textContent = '경력 접기 -';

                // 나타난 요소들에 애니메이션 적용
                const items = hiddenExperiences.querySelectorAll('.experience-item');
                items.forEach((item, index) => {
                    item.style.animation = `fadeInUp 0.8s ease-out forwards`;
                    item.style.animationDelay = `${index * 100}ms`;
                });
            } else {
                hiddenExperiences.classList.add('hidden');
                showMoreBtn.textContent = '경력 더 보기 +';
            }
        });
    }
}

// ==========================================
// 스무스 스크롤 (자동 - 브라우저 설정)
// ==========================================

// CSS에서 scroll-behavior: smooth 설정했으므로 추가 코드 필요 없음

// ==========================================
// 네비게이션 바 배경 변화
// ==========================================

function initNavBarBackground() {
    const nav = document.querySelector('nav');

    if (nav) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 50) {
                nav.classList.remove('bg-dark-surface/80');
                nav.classList.add('bg-dark-surface', 'shadow-lg', 'shadow-black/50');
            } else {
                nav.classList.remove('bg-dark-surface', 'shadow-lg', 'shadow-black/50');
                nav.classList.add('bg-dark-surface/80');
            }
        });
    }
}

// ==========================================
// 스킬 카드 호버 효과
// ==========================================

function initSkillCardHover() {
    const skillCards = document.querySelectorAll('.skill-card');

    skillCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px) scale(1.05)';
        });

        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
}

// ==========================================
// 프로젝트 카드 호버 효과
// ==========================================

function initProjectCardHover() {
    const projectCards = document.querySelectorAll('.project-card');

    projectCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.boxShadow = '0 25px 50px -12px rgba(0, 0, 0, 0.25)';
            this.style.transform = 'translateY(-8px) scale(1.02)';
        });

        card.addEventListener('mouseleave', function() {
            this.style.boxShadow = '0 10px 15px -3px rgba(0, 0, 0, 0.1)';
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
}

// ==========================================
// 버튼 호버 효과
// ==========================================

function initButtonHover() {
    const buttons = document.querySelectorAll('a[href*="#"], button');

    buttons.forEach(btn => {
        btn.addEventListener('mouseenter', function() {
            if (this.classList.contains('bg-gradient-to-r')) {
                this.style.boxShadow = '0 20px 25px -5px rgba(59, 130, 246, 0.3)';
                this.style.transform = 'translateY(-2px)';
            }
        });

        btn.addEventListener('mouseleave', function() {
            this.style.boxShadow = 'none';
            this.style.transform = 'translateY(0)';
        });
    });
}

// ==========================================
// 페이지 로드 시 초기 애니메이션
// ==========================================

function initPageLoadAnimation() {
    const fadeElements = document.querySelectorAll('.fade-in-up');

    fadeElements.forEach((element, index) => {
        // 처음에는 보이지 않도록
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';

        // 초기 로드 시 애니메이션 실행
        setTimeout(() => {
            element.style.animation = `fadeInUp 0.8s ease-out forwards`;
            element.style.animationDelay = `${index * 100}ms`;
        }, 100);
    });
}

// ==========================================
// 성능 최적화: Debounce 함수
// ==========================================

function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// ==========================================
// 프로젝트 필터링
// ==========================================

function initProjectFilter() {
    const filterButtons = document.querySelectorAll('.project-filter');
    const projectCards = document.querySelectorAll('.project-card');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            const category = button.dataset.category;

            // 버튼 활성화 상태 변경
            filterButtons.forEach(btn => {
                btn.classList.remove('active', 'bg-cyan-accent', 'text-dark-bg');
                btn.classList.add('bg-dark-surface', 'text-gray-300');
            });

            button.classList.add('active', 'bg-cyan-accent', 'text-dark-bg');
            button.classList.remove('bg-dark-surface', 'text-gray-300');

            // 프로젝트 카드 필터링
            projectCards.forEach(card => {
                const cardCategory = card.dataset.category;

                if (category === 'all' || cardCategory === category) {
                    card.style.display = 'block';
                    card.style.animation = 'fadeInUp 0.8s ease-out forwards';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });
}

// ==========================================
// 초기화 - 모든 기능 실행
// ==========================================

document.addEventListener('DOMContentLoaded', function() {
    // 애니메이션 초기화
    initPageLoadAnimation();

    // 스크롤 애니메이션 초기화
    setTimeout(initScrollAnimations, 100);

    // 네비게이션 하이라이트
    setTimeout(initNavHighlight, 200);

    // 네비게이션 바 배경
    initNavBarBackground();

    // 버튼 상호작용
    initShowMoreButton();

    // 호버 효과들
    initSkillCardHover();
    initProjectCardHover();
    initButtonHover();

    // 프로젝트 필터링
    initProjectFilter();
});

// ==========================================
// 창 크기 변경 시 처리
// ==========================================

window.addEventListener('resize', debounce(function() {
    // 필요한 경우 여기에 리사이즈 처리 코드 추가
}, 250));

// ==========================================
// 성능 모니터링 (개발용)
// ==========================================

if (process.env.NODE_ENV === 'development') {
    window.addEventListener('load', function() {
        const perfData = window.performance.timing;
        const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
        console.log('페이지 로드 시간:', pageLoadTime, 'ms');
    });
}

// ==========================================
// 에러 처리
// ==========================================

window.addEventListener('error', function(event) {
    console.error('에러 발생:', event.error);
});
