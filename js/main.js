/* ========================================
   0. 중앙 상태 관리 (STATE 객체)
======================================== */

const STATE = {
    theme: localStorage.getItem("theme") || "light",
    isMenuOpen: false,
    apiStatus: "idle", // "idle" | "loading" | "success" | "empty" | "error"
    repositories: []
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

function renderProjects() {
    if (STATE.apiStatus === "loading") {
        githubStatus.textContent = "GitHub 저장소를 불러오는 중...";
        retryButton.style.display = "none";
        return;
    }

    if (STATE.apiStatus === "error") {
        projectList.replaceChildren();
        githubStatus.textContent =
            "저장소를 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.";
        retryButton.style.display = "inline-block";
        return;
    }

    if (STATE.apiStatus === "empty") {
        projectList.replaceChildren();
        githubStatus.textContent = "표시할 공개 저장소가 없습니다.";
        retryButton.style.display = "none";
        return;
    }

    // filter: 포크 저장소 제외 / map: 저장소 객체 배열 -> HTML 카드 배열 변환
    const visibleRepos = STATE.repositories.filter((repo) => !repo.fork);
    const cardsHTML = visibleRepos.map(createProjectCardHTML).join("");

    projectList.innerHTML = cardsHTML;
    githubStatus.textContent =
        `총 ${visibleRepos.length}개의 공개 저장소를 불러왔습니다.`;
    retryButton.style.display = "none";
}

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