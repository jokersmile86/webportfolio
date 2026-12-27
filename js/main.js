
/* ========================================
   1. DOM 요소 선택
======================================== */

// 메뉴 버튼
const menuToggle = document.querySelector("#menu-toggle");

// 네비게이션 메뉴
const navMenu = document.querySelector("#nav-menu");

// 다크 모드 버튼
const themeToggle = document.querySelector("#theme-toggle");

// HTML body
const body = document.body;

const retryButton = document.querySelector("#retry-github");


/* ========================================
   2. 햄버거 메뉴 이벤트
======================================== */

menuToggle.addEventListener("click", () => {

    // active 클래스 전환
    navMenu.classList.toggle("active");

    // 메뉴가 열려 있는지 확인
    const isActive = navMenu.classList.contains("active");

    // 접근성 상태 업데이트
    menuToggle.setAttribute("aria-expanded", isActive);

    // 버튼 글자 변경
    menuToggle.textContent = isActive ? "✕" : "☰";

});


/* ========================================
   3. 다크 모드 이벤트
======================================== */

// 테마 적용 함수
function applyTheme(theme) {
    body.dataset.theme = theme;

    if (theme === "dark") {
        themeToggle.textContent = "☀️ Light Mode";
    } else {
        themeToggle.textContent = "🌙 Dark Mode";
    }
}

// 저장된 테마 불러오기
const savedTheme = localStorage.getItem("theme") || "light";
applyTheme(savedTheme);

// 다크 모드 버튼
themeToggle.addEventListener("click", () => {
    const currentTheme = body.dataset.theme;
    const newTheme = currentTheme === "dark" ? "light" : "dark";

    applyTheme(newTheme);

    // 선택한 테마 저장
    localStorage.setItem("theme", newTheme);
});


/* ========================================
   4. 메뉴 클릭 시 자동 닫기
======================================== */

const navLinks = document.querySelectorAll("#nav-menu a");

navLinks.forEach((link) => {

    link.addEventListener("click", () => {

        navMenu.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.textContent = "☰";

    });

});

// 스크롤 기능
const header = document.querySelector("header");
const scrollTopButton = document.querySelector("#scroll-top");

window.addEventListener("scroll", () => {
    // 스크롤 위치 확인
    const scrollY = window.scrollY;

    // 헤더 스타일 변경
    header.classList.toggle("scrolled", scrollY > 50);

    // 맨 위로 버튼 표시
    scrollTopButton.classList.toggle("visible", scrollY > 300);
});

// 맨 위로 버튼 클릭
scrollTopButton.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

// 스크롤 등장 애니메이션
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

// GitHub 저장소 불러오기
const projectList = document.querySelector("#project-list");
const githubStatus = document.querySelector("#github-status");

async function fetchGitHubProjects() {
    try {
        githubStatus.textContent = "GitHub 저장소를 불러오는 중...";

        retryButton.style.display = "none";

        const response = await fetch(
            "https://api.github.com/users/jokersmile86/repos?sort=updated&per_page=6"
        );

        if (!response.ok) {
            throw new Error("GitHub API 요청에 실패했습니다.");
        }

        const repositories = await response.json();

        // 저장소가 없는 경우
        if (repositories.length === 0) {
            projectList.replaceChildren();
            githubStatus.textContent = "표시할 공개 저장소가 없습니다.";
            retryButton.style.display = "none";
            return;
        }

        // 기존 프로젝트 카드 초기화
        projectList.replaceChildren();

        repositories.forEach((repo) => {
            const card = document.createElement("article");
            card.className = "project-card";

            const title = document.createElement("h3");
            title.textContent = repo.name;

            const description = document.createElement("p");
            description.textContent =
                repo.description || "등록된 프로젝트 설명이 없습니다.";

            const language = document.createElement("p");
            language.textContent = `주요 언어: ${repo.language || "미지정"}`;

            const link = document.createElement("a");
            link.href = repo.html_url;
            link.textContent = "GitHub 바로가기";
            link.target = "_blank";
            link.rel = "noopener noreferrer";

            card.append(title, description, language, link);
            projectList.appendChild(card);
        });

        githubStatus.textContent =
            `총 ${repositories.length}개의 공개 저장소를 불러왔습니다.`;
        retryButton.style.display = "none";
    } catch (error) {
    console.error("GitHub API 오류:", error);

    // 기존 저장소 목록 제거
    projectList.replaceChildren();

    // 오류 메시지 표시
    githubStatus.textContent =
        "저장소를 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.";

    retryButton.style.display = "inline-block";
    }
}

// 함수 실행
fetchGitHubProjects();
retryButton.addEventListener("click", () => {
    fetchGitHubProjects();
});



/* ========================================
   Contact 폼 입력값 검증
======================================== */

const contactForm = document.querySelector("#contact-form");
const formFeedback = document.querySelector("#form-feedback");

// 입력 요소
const nameInput = document.querySelector("#name");
const emailInput = document.querySelector("#email");
const messageInput = document.querySelector("#message");

// 오류 메시지 요소
const nameError = document.querySelector("#name-error");
const emailError = document.querySelector("#email-error");
const messageError = document.querySelector("#message-error");

// 이메일 형식 검사
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// 이름 검사 함수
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
// 이메일 검사 함수
function validateEmail() {
    const email = emailInput.value.trim();

    if (!email) {
        emailError.textContent = "이메일을 입력해 주세요.";
        emailInput.classList.add("invalid")
        return false;
    }

    if (!emailPattern.test(email)) {
        emailError.textContent = "올바른 이메일 주소를 입력해 주세요.";
        return false;
    }

    emailError.textContent = "";
    emailInput.classList.remove("invalid")
    return true;
}

// 메시지 검사 함수
function validateMessage() {
    if (!messageInput.value.trim()) {
        messageError.textContent = "메시지를 입력해 주세요.";
        messageInput.classList.add("invalid")
        return false;
    }

    messageError.textContent = "";
    messageInput.classList.remove("invalid")
    return true;
}

// 입력하는 순간 해당 항목 검사
nameInput.addEventListener("input", validateName);
emailInput.addEventListener("input", validateEmail);
messageInput.addEventListener("input", validateMessage);

// 폼 제출 검사
contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const isNameValid = validateName();
    const isEmailValid = validateEmail();
    const isMessageValid = validateMessage();

    const isFormValid =
        isNameValid && isEmailValid && isMessageValid;

    if (!isFormValid) {
        formFeedback.textContent = "입력 항목을 다시 확인해 주세요.";
        formFeedback.style.color = "red";
        return;
    }

    formFeedback.textContent = "입력이 정상적으로 완료되었습니다!";
    formFeedback.style.color = "green";

    contactForm.reset();
});
