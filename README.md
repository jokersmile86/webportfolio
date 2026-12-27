# 나를 소개하는 반응형 포트폴리오 웹사이트

> 순수 HTML, CSS, JavaScript를 사용해 제작한 반응형 개인 포트폴리오 웹사이트입니다. DOM 조작, 이벤트 처리, 비동기 API 호출, localStorage를 활용한 상태 저장 및 화면 렌더링 과정을 직접 구현했습니다.

## 1. 프로젝트 소개

개인 소개와 기술 스택, GitHub 프로젝트, 연락처 정보를 보여주는 반응형 포트폴리오 웹사이트입니다.

정적인 웹페이지 제작에 그치지 않고, 사용자의 행동과 외부 데이터의 변화에 따라 화면이 동적으로 변경되는 기능을 구현하는 것을 목표로 했습니다.

**주요 목표**

- 모바일·태블릿·데스크톱에 대응하는 반응형 웹사이트
- HTML5 시맨틱 구조와 CSS 레이아웃 설계
- JavaScript DOM 조작 및 이벤트 처리
- GitHub API를 이용한 저장소 목록 표시
- API 로딩·성공·오류·빈 데이터 상태 처리
- localStorage를 활용한 사용자 설정 저장
- Contact 폼 입력값 검증
- GitHub Pages 배포

## 2. 프로젝트 정보

| 항목 | 내용 |
|---|---|
| 프로젝트명 | 반응형 개인 포트폴리오 웹사이트 |
| 개발 방식 | Vanilla HTML, CSS, JavaScript |
| 개발 환경 | Visual Studio Code |
| 버전 관리 | Git / GitHub |
| 배포 | GitHub Pages |

- **GitHub 저장소:** [webportfolio](https://github.com/jokersmile86/webportfolio)
- **Live Demo:** [포트폴리오 웹사이트](https://jokersmile86.github.io/webportfolio/)

## 3. 웹사이트 미리보기

### 3-1. 데스크톱 화면

웹사이트의 전체적인 레이아웃과 주요 콘텐츠를 확인할 수 있습니다.

![데스크톱 포트폴리오 화면](images/screenshots/01-desktop.png)

### 3-2. 모바일 화면 및 햄버거 메뉴

작은 화면에 맞춰 레이아웃이 변경되며, 햄버거 버튼으로 내비게이션 메뉴를 열고 닫을 수 있습니다.

![모바일 화면과 햄버거 메뉴](images/screenshots/02-mobile-menu.png)

### 3-3. 다크 모드

테마 전환 버튼으로 라이트 모드와 다크 모드를 변경할 수 있으며, 선택한 테마는 localStorage에 저장됩니다.

![다크 모드 화면](images/screenshots/03-dark-mode.png)

### 3-4. GitHub API 프로젝트 목록

GitHub REST API를 통해 저장소 정보를 가져와 Projects 영역에 동적으로 표시합니다.

![GitHub API 프로젝트 카드](images/screenshots/04-github-projects.png)

## 4. 주요 기능

### 4-1. 반응형 웹 디자인

- CSS Media Query를 활용한 화면 크기별 스타일 적용
- Flexbox와 CSS Grid를 활용한 콘텐츠 배치
- 모바일 화면에서 세로형 레이아웃 적용
- 모바일 햄버거 메뉴 구현
- 메뉴 링크 선택 시 모바일 메뉴 자동 닫힘
- 작은 화면에서 가로 넘침 방지

### 4-2. 다크 모드

- 버튼 클릭으로 라이트 모드와 다크 모드 전환
- CSS 변수 기반 색상 관리
- localStorage에 테마 설정 저장
- 새로고침 후에도 이전 테마 복원

### 4-3. 스크롤 인터랙션

- 메뉴 클릭 시 해당 섹션으로 부드럽게 이동
- 스크롤 위치에 따른 헤더 스타일 변경
- 페이지 상단으로 이동하는 Scroll Top 버튼
- IntersectionObserver를 활용한 요소 등장 애니메이션

### 4-4. GitHub API 연동

GitHub REST API를 사용해 개인 GitHub 저장소 목록을 동적으로 가져옵니다.

**API 주소**

```text
https://api.github.com/users/jokersmile86/repos?sort=updated&per_page=6
```

**구현 내용**

- `fetch()`를 이용한 GitHub API 요청
- `async/await`를 활용한 비동기 처리
- `response.ok`를 이용한 HTTP 응답 확인
- 저장소 데이터의 동적 렌더링
- 재시도 버튼을 통한 API 요청 재실행

**API 상태별 화면 처리**

| 상태 | 처리 내용 |
|---|---|
| Loading | API 요청 중 로딩 메시지 표시 |
| Success | 응답받은 GitHub 저장소 목록 표시 |
| Error | 요청 실패 메시지와 재시도 버튼 표시 |
| Empty | 표시할 저장소가 없을 때 안내 메시지 표시 |

### 4-5. Contact 폼 유효성 검사

이름, 이메일, 메시지를 입력할 수 있는 연락처 폼을 구현했습니다.

**구현 내용**

- 필수 입력값 검사
- 입력값 앞뒤 공백 제거
- 이메일 형식 검사
- 입력 중 실시간 유효성 검사
- 각 입력 필드별 오류 메시지 표시
- 오류가 발생한 입력란의 테두리 스타일 변경
- 정상 입력 시 성공 메시지 표시
- 성공 처리 후 입력 폼 초기화

> 현재 Contact 폼은 프런트엔드 입력 검증과 성공 메시지 표시 기능을 구현한 상태입니다. 실제 이메일 전송을 위한 백엔드 또는 외부 메일 서비스는 연결하지 않았습니다.

## 5. 사용 기술

| 기술 | 활용 내용 |
|---|---|
| HTML5 | 시맨틱 웹페이지 구조 및 입력 폼 |
| CSS3 | 반응형 디자인, Flexbox, Grid, CSS 변수, 애니메이션 |
| JavaScript ES6+ | DOM 조작, 이벤트 처리, 배열 메서드 |
| Fetch API | GitHub REST API 데이터 요청 |
| async/await | 비동기 데이터 처리 |
| localStorage | 다크 모드 설정 저장 및 복원 |
| IntersectionObserver | 스크롤 기반 애니메이션 |
| Git / GitHub | 소스 코드 버전 관리 |
| GitHub Pages | 정적 웹사이트 배포 |

React, Vue, jQuery, Bootstrap, Tailwind CSS 등의 프런트엔드 프레임워크 없이 순수 HTML, CSS, JavaScript로 구현했습니다.

## 6. 프로젝트 폴더 구조

```text
webportfolio/
├─ index.html
├─ README.md
│
├─ css/
│  └─ style.css
│
├─ js/
│  └─ main.js
│
└─ images/
   ├─ profile.jpg
   └─ screenshots/
      ├─ 01-desktop.png
      ├─ 02-mobile-menu.png
      ├─ 03-dark-mode.png
      └─ 04-github-projects.png
```

| 파일 및 폴더 | 역할 |
|---|---|
| index.html | 웹페이지의 전체 HTML 구조 |
| css/style.css | 디자인, 레이아웃, 반응형 스타일 |
| js/main.js | 이벤트 처리, API 요청, 화면 렌더링 |
| images/ | 프로필 및 이미지 리소스 |
| images/screenshots/ | 웹사이트 구현 및 테스트 스크린샷 |
| README.md | 프로젝트 설명 및 문서 |

## 7. 주요 동작 흐름

### 7-1. 다크 모드

```text
테마 버튼 클릭
      ↓
현재 테마 확인
      ↓
라이트 ↔ 다크 모드 변경
      ↓
localStorage에 설정 저장
      ↓
CSS 변수에 따라 화면 변경
      ↓
새로고침 후 저장된 테마 복원
```

### 7-2. GitHub API

```text
페이지 로드 또는 재시도 버튼 클릭
      ↓
Loading 상태 표시
      ↓
GitHub API 요청
      ↓
HTTP 응답 확인
      ↓
 ┌──────────┬──────────┬──────────┐
 ↓          ↓          ↓
Success    Empty      Error
 ↓          ↓          ↓
저장소     데이터 없음  오류 및
카드 표시  안내 표시    재시도 표시
```

### 7-3. Contact 폼

```text
사용자 입력
      ↓
입력값 공백 제거 및 검사
      ↓
실시간 유효성 확인
      ↓
오류가 있으면 해당 필드에 오류 표시
      ↓
모든 입력값이 유효하면
성공 메시지 표시 및 폼 초기화
```

### 7-4. 모바일 메뉴

```text
햄버거 버튼 클릭
      ↓
메뉴 열림 / 닫힘 상태 변경
      ↓
CSS 클래스 변경
      ↓
메뉴 표시 상태 업데이트
      ↓
메뉴 링크 선택 시 자동 닫힘
```

## 8. 테스트 및 검증 결과

각 기능을 브라우저에서 직접 실행하며 테스트했습니다.

| 테스트 항목 | 확인 내용 | 결과 |
|---|---|---|
| 데스크톱 화면 | 레이아웃 및 콘텐츠 표시 | 통과 |
| 태블릿 화면 | 반응형 레이아웃 | 통과 |
| 모바일 화면 | 메뉴 및 콘텐츠 배치 | 통과 |
| 햄버거 메뉴 | 열기·닫기 및 링크 선택 | 통과 |
| 다크 모드 | 테마 전환 및 새로고침 유지 | 통과 |
| 스크롤 기능 | 부드러운 이동 및 헤더 변경 | 통과 |
| Scroll Top | 버튼 표시 및 상단 이동 | 통과 |
| 스크롤 애니메이션 | 요소 등장 효과 | 통과 |
| Contact 폼 | 빈 값 및 잘못된 이메일 검사 | 통과 |
| Contact 폼 | 정상 입력 및 성공 처리 | 통과 |
| GitHub API | 로딩 상태 | 통과 |
| GitHub API | 정상 데이터 표시 | 통과 |
| GitHub API | 오류 상태 표시 | 통과 |
| GitHub API | 빈 데이터 상태 표시 | 통과 |
| GitHub API | 재시도 버튼 동작 | 통과 |
| GitHub Pages | 실제 배포 사이트 접속 | 통과 |

GitHub API의 각 상태는 브라우저 개발자 도구의 네트워크 환경 변경 및 테스트 데이터 조정을 통해 확인했습니다.

배포 후에도 다크 모드 유지, GitHub 저장소 표시, Contact 폼 오류 표시 등 주요 기능을 확인했습니다.

## 9. 실행 방법

프로젝트를 로컬 PC에서 실행하려면 다음 순서로 진행합니다.

**1. 저장소 Clone**

```bash
git clone https://github.com/jokersmile86/webportfolio.git
```

**2. 프로젝트 폴더 이동**

```bash
cd webportfolio
```

**3. VS Code에서 프로젝트 열기**

```bash
code .
```

**4. 웹페이지 실행**

VS Code의 Live Server 확장 프로그램을 사용해 `index.html`을 실행합니다.

## 10. GitHub Pages 배포

GitHub Pages를 이용해 정적 웹사이트를 배포했습니다.

| 항목 | 설정 |
|---|---|
| Source | Deploy from a branch |
| Branch | main |
| Folder | / (root) |
| HTTPS | 적용 |

**배포 주소**

[https://jokersmile86.github.io/webportfolio/](https://jokersmile86.github.io/webportfolio/)

GitHub 저장소의 Settings → Pages에서 배포 소스를 설정했으며, 실제 배포된 주소에 접속해 웹사이트 표시와 주요 기능을 확인했습니다.

## 11. 프로젝트를 통해 학습한 내용

이번 프로젝트를 통해 단순히 HTML 요소를 배치하고 CSS로 꾸미는 것을 넘어, JavaScript를 이용해 실제 웹페이지의 동작을 구현하는 과정을 경험했습니다.

- HTML 시맨틱 구조와 CSS 레이아웃 설계
- 미디어 쿼리를 활용한 반응형 웹 구현
- JavaScript DOM 선택 및 이벤트 처리
- 클래스와 상태 변경에 따른 화면 업데이트
- Fetch API와 async/await를 활용한 비동기 요청
- API 응답에 따른 로딩·성공·오류·빈 상태 처리
- localStorage를 활용한 사용자 설정 유지
- 폼 입력값 검증과 사용자 피드백 처리
- Git을 활용한 버전 관리 및 GitHub Pages 배포

특히 이벤트 발생 → 상태 변경 → 화면 렌더링으로 이어지는 흐름을 직접 구현하면서 웹페이지가 사용자 입력과 외부 데이터에 반응하는 방식을 익힐 수 있었습니다.

## 12. 과제 목표 및 핵심 개념 설명

이번 과제에서 요구하는 핵심 목표는 웹페이지를 단순히 구현하는 것에 그치지 않고, 각 기술을 왜 사용했으며 어떤 기준으로 설계했는지 설명할 수 있는 것입니다.

아래는 이번 포트폴리오 프로젝트에 적용한 개념과 구현 기준입니다.

### 12-1. HTML 시맨틱 태그를 사용하는 이유와 구조 설계 기준

시맨틱 태그는 HTML 요소의 역할과 의미를 명확하게 표현하기 위해 사용합니다.

예를 들어 `div`만 사용해 페이지를 구성하면 각 영역이 어떤 역할을 하는지 HTML 구조만으로 파악하기 어렵습니다. 반면 `header`, `nav`, `main`, `section`, `footer`와 같은 태그를 사용하면 콘텐츠의 목적과 구조를 쉽게 이해할 수 있습니다.

**이번 프로젝트의 구조 설계 기준**

| 태그 | 사용 목적 |
|---|---|
| `header` | 로고와 내비게이션 등 페이지 상단 영역 |
| `nav` | 주요 섹션으로 이동하는 메뉴 |
| `main` | 페이지의 핵심 콘텐츠 영역 |
| `section` | About, Skills, Projects, Contact 등 주제별 콘텐츠 |
| `footer` | 저작권 및 페이지 하단 정보 |

각 영역을 콘텐츠의 목적에 맞춰 구분하고, 내비게이션 링크와 섹션의 `id`를 연결해 사용자가 원하는 영역으로 이동할 수 있도록 설계했습니다.

**핵심 학습 내용**

- 시맨틱 태그는 HTML 구조의 의미를 명확하게 합니다.
- 브라우저, 검색 엔진, 보조 기술이 문서 구조를 이해하는 데 도움을 줍니다.
- 태그를 선택할 때는 단순한 디자인보다 콘텐츠의 의미와 역할을 기준으로 판단해야 합니다.

### 12-2. CSS Flexbox와 Grid의 차이 및 선택 기준

Flexbox와 Grid는 요소의 위치와 배치를 관리하는 CSS 레이아웃 기술입니다.

| 구분 | Flexbox | Grid |
|---|---|---|
| 기본 방향 | 1차원 레이아웃 | 2차원 레이아웃 |
| 주요 기준 | 행 또는 열 | 행과 열 |
| 적합한 용도 | 메뉴, 버튼, 가로·세로 정렬 | 카드 목록, 복합적인 영역 배치 |
| 주요 속성 | `display: flex`, `justify-content`, `align-items` | `display: grid`, `grid-template-columns`, `gap` |

**이번 프로젝트에서의 선택 기준**

- 내비게이션 메뉴와 About 영역처럼 요소를 한 방향으로 정렬하는 경우 Flexbox를 사용했습니다.
- Projects 영역처럼 여러 카드를 행과 열로 배치하는 경우 Grid를 사용했습니다.
- 모바일 화면에서는 미디어 쿼리를 이용해 화면 크기에 맞게 배치 방향과 열의 수를 변경했습니다.

**핵심 학습 내용**

Flexbox는 한 방향의 정렬과 공간 배분에 적합하고, Grid는 행과 열을 함께 관리하는 레이아웃에 적합합니다. 두 기술은 서로 대체하는 관계가 아니라 목적에 따라 함께 사용할 수 있습니다.

### 12-3. querySelector와 addEventListener를 활용한 DOM 이벤트 처리

JavaScript는 DOM(Document Object Model)을 통해 HTML 요소에 접근하고, 사용자의 동작에 따라 화면을 변경할 수 있습니다.

이번 프로젝트에서는 다음과 같은 흐름을 사용했습니다.

```javascript
// 1. HTML 요소 선택
const menuToggle = document.querySelector("#menu-toggle");

// 2. 이벤트 등록
menuToggle.addEventListener("click", () => {
    // 3. 사용자 클릭에 따른 동작 처리
});
```

**핵심 개념**

- `querySelector()`는 CSS 선택자를 이용해 HTML 요소 하나를 선택합니다.
- `querySelectorAll()`은 선택 조건에 맞는 여러 요소를 선택합니다.
- `addEventListener()`는 클릭, 입력, 제출 등의 이벤트를 등록합니다.
- `classList.toggle()`은 클래스의 존재 여부에 따라 추가하거나 제거합니다.

이번 프로젝트에서는 햄버거 메뉴, 다크 모드, Scroll Top 버튼, Contact 폼 등에 이러한 DOM 선택과 이벤트 처리 방식을 적용했습니다.

### 12-4. 화살표 함수, 구조분해 할당, map과 filter의 활용

JavaScript ES6+ 문법은 코드를 간결하고 읽기 쉽게 작성하는 데 도움을 줍니다.

**① 화살표 함수**

화살표 함수는 함수를 간결하게 표현하는 문법입니다.

```javascript
const add = (a, b) => a + b;
```

이벤트 처리나 배열 메서드의 콜백 함수 등을 작성할 때 유용합니다.

**② 구조분해 할당**

배열이나 객체에서 필요한 값을 간결하게 추출할 수 있습니다.

```javascript
const project = {
    name: "Portfolio",
    language: "JavaScript"
};

const { name, language } = project;
```

API에서 전달받은 객체의 특정 속성을 사용할 때 활용할 수 있습니다.

**③ map()**

배열의 각 요소를 원하는 형태로 변환해 새로운 배열을 만듭니다.

```javascript
const numbers = [1, 2, 3];

const doubled = numbers.map(number => number * 2);

// 결과: [2, 4, 6]
```

이번 프로젝트에서는 GitHub API로 받은 저장소 배열을 화면에 표시할 프로젝트 카드 형태로 변환하는 데 활용했습니다.

**④ filter()**

조건에 맞는 요소만 골라 새로운 배열을 만듭니다.

```javascript
const numbers = [1, 2, 3, 4, 5];

const evenNumbers = numbers.filter(number => number % 2 === 0);

// 결과: [2, 4]
```

API에서 받은 저장소 중 특정 조건에 해당하는 데이터만 표시하고 싶을 때 활용할 수 있습니다.

**핵심 학습 내용**

- 화살표 함수는 콜백 함수와 간결한 함수 표현에 유용합니다.
- 구조분해 할당은 객체와 배열의 필요한 값을 추출할 때 유용합니다.
- `map()`은 데이터 변환에 사용합니다.
- `filter()`는 조건에 맞는 데이터 선택에 사용합니다.
- 두 배열 메서드는 원본 배열을 직접 변경하지 않고 새로운 배열을 반환합니다.

### 12-5. Fetch와 async/await를 활용한 비동기 데이터 처리

GitHub API 요청은 서버에서 응답이 돌아올 때까지 시간이 필요합니다. 이 작업이 완료될 때까지 브라우저의 다른 동작이 멈추지 않도록 비동기 방식으로 처리했습니다.

**기본 흐름**

```text
API 요청 시작
    ↓
Loading 화면 표시
    ↓
fetch()로 데이터 요청
    ↓
응답 대기
    ↓
HTTP 응답 확인
    ↓
JSON 데이터 변환
    ↓
데이터 유무에 따라 Success 또는 Empty
    ↓
요청 실패 시 Error 표시
```

**개념 설명**

- `fetch()`는 네트워크 요청을 보내고 Promise를 반환합니다.
- `async`는 비동기 함수를 선언합니다.
- `await`는 Promise의 결과를 기다린 뒤 다음 코드를 실행합니다.
- `try...catch`는 비동기 요청 중 발생하는 예외를 처리하는 데 사용합니다.
- `response.ok`를 확인하면 HTTP 응답이 정상 범위인지 판단할 수 있습니다.

**이번 프로젝트의 API 화면 상태**

| 상태 | 발생 조건 | UI 처리 |
|---|---|---|
| Loading | API 요청 시작 | 로딩 메시지 표시 |
| Success | 정상 응답 및 데이터 존재 | 프로젝트 카드 표시 |
| Empty | 정상 응답이지만 데이터가 없음 | 빈 데이터 안내 |
| Error | 네트워크 오류 또는 HTTP 오류 등 | 오류 메시지와 재시도 버튼 |

단순히 데이터를 가져오는 것에서 끝나지 않고, 요청의 진행 상황과 결과에 맞춰 사용자에게 적절한 화면을 제공하도록 구현했습니다.

### 12-6. 이벤트 → 상태 변경 → DOM 업데이트 흐름

이번 과제에서 가장 중요하게 학습한 부분입니다.

하나의 기능은 단순히 버튼을 클릭하는 것으로 끝나는 것이 아니라, 이벤트가 발생하고 상태가 변경된 다음 그 결과가 화면에 반영되는 과정으로 구성됩니다.

**기본 구조**

```text
사용자 행동
    ↓
이벤트 발생
    ↓
이벤트 핸들러 실행
    ↓
상태 변경
    ↓
DOM 업데이트
    ↓
화면에 변경 결과 표시
```

**실제 프로젝트 적용 사례**

| 기능 | 이벤트 | 상태 변경 | DOM 업데이트 |
|---|---|---|---|
| 다크 모드 | 테마 버튼 클릭 | 현재 테마 변경 | 전체 색상 테마 변경 |
| 모바일 메뉴 | 햄버거 버튼 클릭 | 메뉴 열림/닫힘 | 메뉴 표시 변경 |
| GitHub API | 페이지 로드 또는 재시도 | Loading/Success/Error/Empty | 프로젝트 영역 변경 |
| Contact 폼 | 입력 및 제출 | 입력값 유효성 상태 변경 | 오류 또는 성공 메시지 표시 |

**다크 모드 동작 예시**

```text
테마 버튼 클릭
    ↓
click 이벤트 발생
    ↓
현재 테마 확인
    ↓
테마 상태 변경
    ↓
localStorage 저장
    ↓
DOM의 테마 관련 클래스 또는 속성 변경
    ↓
CSS 변수에 따라 화면 갱신
```

이러한 흐름은 React와 같은 프런트엔드 프레임워크의 상태 기반 렌더링을 이해하는 기초가 됩니다.

React에서는 상태가 변경되면 관련 컴포넌트가 다시 렌더링되는 방식으로 화면이 업데이트됩니다. 이번 프로젝트에서는 프레임워크 없이 JavaScript로 이벤트, 상태, DOM 업데이트 과정을 직접 연결해 보았습니다.

> 이번 프로젝트에서의 상태는 별도의 React state가 아니라 JavaScript 변수, DOM 클래스와 속성, API 처리 결과, 폼 검증 결과, localStorage 등을 통해 관리했습니다.

### 12-7. 과제 목표 최종 정리

| 과제 목표 | 프로젝트 적용 내용 |
|---|---|
| HTML 시맨틱 구조 설계 | Header, Nav, Main, Section, Footer |
| Flexbox와 Grid 차이 이해 | 내비게이션 및 About은 Flexbox, 프로젝트 카드는 Grid |
| DOM 선택과 이벤트 연결 | querySelector, querySelectorAll, addEventListener |
| ES6+ 문법 이해 | 화살표 함수, 구조분해 할당, map, filter |
| 비동기 데이터 처리 | Fetch API, async/await, 오류 처리 |
| 상태와 렌더링 흐름 이해 | 이벤트 → 상태 변경 → DOM 업데이트 |

이 과제를 통해 각 기술의 사용법뿐 아니라, 어떤 상황에서 해당 기술을 선택하고 실제 기능 구현에 어떻게 연결하는지 설명할 수 있도록 학습했습니다.

### 12-8. 상태 중앙 관리(`STATE`)와 테마 전환 방식

이번 프로젝트에서는 여러 곳에 흩어져 있던 상태 값을 `STATE` 객체 하나로 모아 관리했습니다.

- **`STATE` 객체 분리 이유:** 테마(`theme`), 메뉴 열림 여부(`isMenuOpen`), API 상태(`apiStatus`), 저장소 목록(`repositories`)을 단일 객체(단일 진실 공급원)로 관리하면 상태 변경 시점과 화면 갱신(`render`) 함수를 추적하기 쉽고 디버깅이 명확해집니다.
- **테마 전환 방식(`data-theme` + `dark-mode` 클래스):** CSS 변수 전환은 `[data-theme="dark"]` 속성 선택자로 제어하고, JavaScript에서는 `body.dataset.theme`와 `body.classList.toggle("dark-mode", ...)`를 함께 동기화해 상태와 스타일 기준이 어긋나지 않도록 설계했습니다.

### 12-9. 이벤트 등록 방식 선택 이유

- **이벤트 위임 활용:** `#nav-menu` 내부 링크(`<a>`)마다 개별 `click` 리스너를 중복 등록하지 않고, 상위 `<ul>` 요소에 한 번만 `addEventListener`를 등록해 `event.target.closest("a")`로 처리했습니다.
- **유지보수성:** 향후 메뉴 항목이 늘어나거나 동적으로 바뀌어도 이벤트 리스너를 추가 등록·해제할 필요가 없어 메모리 사용과 코드 중복을 줄일 수 있습니다.

### 12-10. `filter()`와 `map()` 실제 적용 근거

GitHub API 응답 데이터를 곧바로 DOM에 추가하지 않고, 다음 두 단계의 배열 메서드로 가공했습니다.

1. **`filter()`:** `repositories.filter((repo) => !repo.fork)`로 포크(fork) 저장소를 제외해 본인의 원본 저장소만 선별했습니다.
2. **`map()`:** 선별된 배열을 `map(createProjectCardHTML)`으로 순회해 각 저장소 객체를 HTML 카드 문자열 배열로 변환한 뒤 `.join("")`으로 렌더링했습니다.

### 12-11. 반응형 브레이크포인트 및 모바일 퍼스트 설계

| 브레이크포인트 | 적용 의도 |
|---|---|
| 기본 (데스크톱) | 3열 Grid 카드 배치와 가로형 내비게이션으로 넓은 화면 활용 |
| `1024px` 이하 (태블릿) | 2열 Grid로 축소하고 Hero 폰트·섹션 여백을 조정해 가독성 유지 |
| `768px` 이하 (모바일) | 1열 Grid와 햄버거 메뉴로 전환해 터치 조작성과 세로 스크롤 최적화 |
| `480px` 이하 (소형 모바일) | 제목 크기와 카드 패딩을 축소해 가로 넘침 방지 |

현재 스타일시트는 데스크톱 레이아웃을 먼저 잡은 뒤 `max-width`로 축소하는 방식(Desktop-First)으로 작성되어 있습니다. 추후 **모바일 퍼스트(`min-width` 확장 방식)**로 리팩터링하면 모바일 환경에서 불필요한 스타일 덮어쓰기를 줄이고 초기 로딩 시 핵심 콘텐츠부터 빠르게 렌더링할 수 있다는 장점이 있습니다.

### 12-12. 보너스 기능 구현

#### ① 프로젝트 언어별 필터링 (`filter()` + 이벤트 위임)
- GitHub API로 불러온 저장소 목록에서 `map()`과 `Set`으로 중복 없는 언어 목록(`All`, `HTML`, `JavaScript`, `Python` 등)을 추출해 필터 버튼을 동적으로 생성했습니다.
- 필터 버튼 클릭 시 상위 컨테이너(`#project-filters`)에 등록한 **이벤트 위임** 리스너가 `STATE.selectedLanguage` 값을 변경하고 `renderProjects()`를 다시 호출합니다.
- 선택된 언어에 맞춰 `repositories.filter(...)`로 카드를 즉시 걸러내어 **이벤트 → 상태 변경 → DOM 업데이트** 흐름을 확장했습니다.

#### ② Hero 섹션 타이핑 효과
- `setTimeout`과 문자열 `slice()`를 활용해 Hero 제목 영역(`#typing-text`)에 문구가 한 글자씩 입력·삭제되며 순환하는 타이핑 효과를 구현했습니다.
- 커서 깜빡임은 CSS `@keyframes blink` 애니메이션으로 분리해 JS 부하를 줄였습니다.
---

**GitHub Repository:** [jokersmile86/webportfolio](https://github.com/jokersmile86/webportfolio)

**Live Demo:** [https://jokersmile86.github.io/webportfolio/](https://jokersmile86.github.io/webportfolio/)