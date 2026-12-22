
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

themeToggle.addEventListener("click", () => {

    // 다크 모드 전환
    const isDark = body.dataset.theme === "dark";

    if (isDark) {

        body.dataset.theme = "light";
        themeToggle.textContent = "🌙 Dark Mode";

    } else {

        body.dataset.theme = "dark";
        themeToggle.textContent = "☀️ Light Mode";

    }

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
