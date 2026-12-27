/* ========================================
   0. 중앙 상태 관리 (STATE 객체)
======================================== */

const STATE = {
    theme: localStorage.getItem("theme") || "light",
    isMenuOpen: false,
    apiStatus: "idle", // "idle" | "loading" | "success" | "empty" | "error"
    repositories: [],
    selectedLanguage: "All" // 보너스: 현재 선택된 언어 필터
};

/* ========================================
   1. DOM 요소 선택
======================================== */

const body = document.body;
const header = document.querySelector("header");
const menuToggle = document.querySelector("#menu-toggle");
const navMenu = document.querySelector("#nav-menu");
const themeToggle = document.querySelector("#theme-toggle");
const scrollTopButton = document.querySelector("#scroll-top");

const projectList = document.querySelector("#project-list");
const githubStatus = document.querySelector("#github-status");
const retryButton = document.querySelector("#retry-github");

const contactForm = document.querySelector("#contact-form");
const formFeedback = document.querySelector("#form-feedback");
const nameInput = document.querySelector("#name");
const emailInput = document.querySelector("#email");
const messageInput = document.querySelector("#message");
const nameError = document.querySelector("#name-error");
const emailError = document.querySelector("#email-error");
const messageError = document.querySelector("#message-error");

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// 보너스 과제
const projectFilters = document.querySelector("#project-filters");
const typingTextEl = document.querySelector("#typing-text");

/* ========================================
   2. 햄버거 메뉴 (이벤트 위임 포함)
======================================== */

function renderMenu() {
    navMenu.classList.toggle("active", STATE.isMenuOpen);
    menuToggle.setAttribute("aria-expanded", String(STATE.isMenuOpen));
    menuToggle.textContent = STATE.isMenuOpen ? "✕" : "☰";
}

menuToggle.addEventListener("click", () => {
    STATE.isMenuOpen = !STATE.isMenuOpen;
    renderMenu();
});

// 이벤트 위임: 메뉴 링크마다 개별 리스너를 중복 등록하지 않고 상위 ul에서 처리
navMenu.addEventListener("click", (event) => {
    const link = event.target.closest("a");
    if (!link) return;

    STATE.isMenuOpen = false;
    renderMenu();
});

/* ========================================
   3. 다크 모드 (dataset + class 동기화)
======================================== */

function applyTheme(theme) {
    STATE.theme = theme === "dark" ? "dark" : "light";

    // CSS [data-theme="dark"] 변수와 클래스 토글 모두 동기화
    body.dataset.theme = STATE.theme;
    body.classList.toggle("dark-mode", STATE.theme === "dark");

    themeToggle.textContent =
        STATE.theme === "dark" ? "☀️ Light Mode" : "🌙 Dark Mode";

    localStorage.setItem("theme", STATE.theme);
}

// 초기 테마 적용
applyTheme(STATE.theme);

themeToggle.addEventListener("click", () => {
    const nextTheme = STATE.theme === "dark" ? "light" : "dark";
    applyTheme(nextTheme);
});

/* ========================================
   4. 스크롤 인터랙션
======================================== */

window.addEventListener("scroll", () => {
    const scrollY = window.scrollY;
    header.classList.toggle("scrolled", scrollY > 50);
    scrollTopButton.classList.toggle("visible", scrollY > 300);
});

scrollTopButton.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

// IntersectionObserver 스크롤 등장 애니메이션
const fadeElements = document.querySelectorAll(
    "#about, #skills, #projects, #contact"
);

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.15
});

fadeElements.forEach((element) => {
    element.classList.add("fade-in");
    observer.observe(element);
});

/* ========================================
   5. GitHub API 연동 (filter + map + 구조분해 할당)
======================================== */

function createProjectCardHTML(repo) {
    const { name, description, language, html_url } = repo;
    const safeDesc = description || "등록된 프로젝트 설명이 없습니다.";
    const safeLang = language || "미지정";

    return `
        <article class="project-card">
            <h3>${name}</h3>
            <p>${safeDesc}</p>
            <p>주요 언어: ${safeLang}</p>
            <a href="${html_url}" target="_blank" rel="noopener noreferrer">
                GitHub 바로가기
            </a>
        </article>
    `;
}

function renderFilterButtons() {
    if (!projectFilters) return;

    const visibleRepos = STATE.repositories.filter((repo) => !repo.fork);
    // 저장소의 언어 목록을 중복 없이 추출 (언어 미지정 항목 제외)
    const languages = [
        "All",
        ...new Set(visibleRepos.map((repo) => repo.language).filter(Boolean))
    ];

    projectFilters.innerHTML = languages
        .map((lang) => {
            const isActive = STATE.selectedLanguage === lang ? "active" : "";
            return `<button type="button" class="filter-btn ${isActive}" data-language="${lang}">${lang}</button>`;
        })
        .join("");
}

function renderProjects() {
    if (STATE.apiStatus === "loading") {
        githubStatus.textContent = "GitHub 저장소를 불러오는 중...";
        retryButton.style.display = "none";
        projectFilters.innerHTML = "";
        return;
    }

    if (STATE.apiStatus === "error") {
        projectList.replaceChildren();
        projectFilters.innerHTML = "";
        githubStatus.textContent =
            "저장소를 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.";
        retryButton.style.display = "inline-block";
        return;
    }

    if (STATE.apiStatus === "empty") {
        projectList.replaceChildren();
        projectFilters.innerHTML = "";
        githubStatus.textContent = "표시할 공개 저장소가 없습니다.";
        retryButton.style.display = "none";
        return;
    }
    // 1) 포크 제외
    const nonForkRepos = STATE.repositories.filter((repo) => !repo.fork);

    // 2) 선택된 언어로 추가 필터링
    const filteredRepos =
        STATE.selectedLanguage === "All"
            ? nonForkRepos
            : nonForkRepos.filter(
                  (repo) => repo.language === STATE.selectedLanguage
              );

    // 필터 버튼 및 프로젝트 카드 렌더링
    renderFilterButtons();
    projectList.innerHTML = filteredRepos.map(createProjectCardHTML).join("");

    githubStatus.textContent =
        STATE.selectedLanguage === "All"
            ? `총 ${filteredRepos.length}개의 공개 저장소를 불러왔습니다.`
            : `${STATE.selectedLanguage} 프로젝트 ${filteredRepos.length}개를 표시 중입니다.`;
    retryButton.style.display = "none";
}
// 이벤트 위임: 필터 버튼 클릭 처리
projectFilters.addEventListener("click", (event) => {
    const button = event.target.closest(".filter-btn");
    if (!button) return;

    STATE.selectedLanguage = button.dataset.language;
    renderProjects();
});

async function fetchGitHubProjects() {
    STATE.apiStatus = "loading";
    renderProjects();

    try {
        const response = await fetch(
            "https://api.github.com/users/jokersmile86/repos?sort=updated&per_page=6"
        );

        if (!response.ok) {
            throw new Error(`HTTP 오류: ${response.status}`);
        }

        const repositories = await response.json();
        STATE.repositories = repositories;

        const visibleRepos = repositories.filter((repo) => !repo.fork);
        STATE.apiStatus = visibleRepos.length === 0 ? "empty" : "success";
        renderProjects();
    } catch (error) {
        console.error("GitHub API 오류:", error);
        STATE.apiStatus = "error";
        renderProjects();
    }
}

fetchGitHubProjects();
retryButton.addEventListener("click", fetchGitHubProjects);

/* ========================================
   6. Contact 폼 입력값 검증
======================================== */

function validateName() {
    if (!nameInput.value.trim()) {
        nameError.textContent = "이름을 입력해 주세요.";
        nameInput.classList.add("invalid");
        return false;
    }
    nameError.textContent = "";
    nameInput.classList.remove("invalid");
    return true;
}

function validateEmail() {
    const email = emailInput.value.trim();

    if (!email) {
        emailError.textContent = "이메일을 입력해 주세요.";
        emailInput.classList.add("invalid");
        return false;
    }

    if (!emailPattern.test(email)) {
        emailError.textContent = "올바른 이메일 주소를 입력해 주세요.";
        emailInput.classList.add("invalid");
        return false;
    }

    emailError.textContent = "";
    emailInput.classList.remove("invalid");
    return true;
}

function validateMessage() {
    if (!messageInput.value.trim()) {
        messageError.textContent = "메시지를 입력해 주세요.";
        messageInput.classList.add("invalid");
        return false;
    }
    messageError.textContent = "";
    messageInput.classList.remove("invalid");
    return true;
}

nameInput.addEventListener("input", validateName);
emailInput.addEventListener("input", validateEmail);
messageInput.addEventListener("input", validateMessage);

contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const isFormValid =
        validateName() && validateEmail() && validateMessage();

    if (!isFormValid) {
        formFeedback.textContent = "입력 항목을 다시 확인해 주세요.";
        formFeedback.className = "feedback-error";
        return;
    }

    formFeedback.textContent = "입력이 정상적으로 완료되었습니다!";
    formFeedback.className = "feedback-success";
    contactForm.reset();
});

/* ========================================
   7. 보너스: Hero 타이핑 효과
======================================== */

const typingMessages = [
    "Hello, I'm Jo",
    "Frontend Learner",
    "Building with Vanilla JS"
];

let messageIndex = 0;
let charIndex = 0;
let isDeleting = false;

function runTypingEffect() {
    if (!typingTextEl) return;

    const currentMessage = typingMessages[messageIndex];

    if (isDeleting) {
        charIndex -= 1;
    } else {
        charIndex += 1;
    }

    typingTextEl.textContent = currentMessage.slice(0, charIndex);

    let delay = isDeleting ? 60 : 120;

    if (!isDeleting && charIndex === currentMessage.length) {
        isDeleting = true;
        delay = 1500; // 문장 완성 후 잠시 대기
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        messageIndex = (messageIndex + 1) % typingMessages.length;
        delay = 400; // 다음 문장 시작 전 대기
    }

    setTimeout(runTypingEffect, delay);
}

runTypingEffect();