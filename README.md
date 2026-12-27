# 나를 소개하는 반응형 포트폴리오 웹사이트

> 순수 HTML, CSS, JavaScript를 사용해 제작한 반응형 개인 포트폴리오 웹사이트입니다. DOM 조작, 이벤트 처리, 비동기 API 호출, localStorage를 활용한 상태 저장 및 화면 렌더링 과정을 직접 구현했습니다.

## 1. 프로젝트 소개

이 프로젝트는 개인 소개와 기술 스택, GitHub 프로젝트, 연락처 정보를 보여주는 반응형 포트폴리오 웹사이트입니다.

단순히 정적인 웹페이지를 만드는 데 그치지 않고, 사용자의 행동과 외부 데이터의 변화에 따라 화면이 어떻게 바뀌는지 구현하는 것을 목표로 했습니다.

**프로젝트 주요 목표**

- HTML5 시맨틱 태그를 활용한 웹페이지 구조 설계
- CSS3를 활용한 반응형 레이아웃 및 다크 모드 구현
- JavaScript DOM 조작과 이벤트 처리
- GitHub API를 활용한 외부 데이터 요청
- 비동기 요청의 로딩·성공·오류·빈 데이터 상태 처리
- localStorage를 활용한 사용자 설정 저장
- Contact 폼의 입력값 검증 및 오류 처리
- GitHub Pages를 통한 웹사이트 배포

## 2. 프로젝트 정보

| 항목 | 내용 |
|---|---|
| 프로젝트명 | 반응형 개인 포트폴리오 웹사이트 |
| 개발 방식 | Vanilla HTML, CSS, JavaScript |
| 개발 환경 | Visual Studio Code |
| 실행 환경 | 웹 브라우저 |
| 버전 관리 | Git / GitHub |
| 배포 | GitHub Pages |

**배포 사이트**

[https://jokersmile86.github.io/webportfolio/](https://jokersmile86.github.io/webportfolio/)

**GitHub 저장소**

[https://github.com/jokersmile86/webportfolio](https://github.com/jokersmile86/webportfolio)

## 3. 주요 기능

### 3-1. 반응형 웹 디자인

데스크톱, 태블릿, 모바일 화면 크기에 맞춰 레이아웃이 변경되도록 구현했습니다.

- CSS Media Query를 활용한 화면 크기별 스타일 적용
- Flexbox와 CSS Grid를 활용한 콘텐츠 배치
- 모바일 화면에서 세로형 레이아웃 적용
- 모바일 햄버거 메뉴 구현
- 모바일 메뉴 선택 시 메뉴 자동 닫힘
- 작은 화면에서 가로 넘침 방지

### 3-2. 다크 모드

사용자가 원하는 화면 테마를 선택할 수 있도록 다크 모드를 구현했습니다.

- 버튼 클릭으로 라이트 모드와 다크 모드 전환
- CSS 변수 기반으로 색상 관리
- `localStorage`에 테마 설정 저장
- 페이지 새로고침 후에도 이전 테마 복원

### 3-3. 스크롤 인터랙션

사용자의 스크롤 동작에 따라 화면 요소가 변경되도록 구현했습니다.

- 메뉴 클릭 시 해당 섹션으로 부드럽게 이동
- 스크롤 위치에 따른 헤더 스타일 변경
- 페이지 상단으로 이동하는 Scroll Top 버튼
- `IntersectionObserver`를 활용한 요소 등장 애니메이션

### 3-4. GitHub API 연동

GitHub REST API를 사용해 개인 GitHub 저장소 목록을 동적으로 불러옵니다.

**API 주소**

```text
https://api.github.com/users/jokersmile86/repos?sort=updated&per_page=6
```

**구현 내용**

- `fetch()`를 이용한 GitHub API 요청
- `async/await`를 활용한 비동기 처리
- `response.ok`를 이용한 HTTP 응답 확인
- `map()` 등을 활용한 저장소 데이터 렌더링
- 저장소 이름 및 설명 등 API 데이터 표시
- 재시도 버튼을 통한 API 요청 재실행

**API 상태별 화면 처리**

| 상태 | 처리 내용 |
|---|---|
| Loading | API 요청 중 로딩 메시지 표시 |
| Success | 응답받은 GitHub 저장소 목록 표시 |
| Error | 요청 실패 메시지와 재시도 버튼 표시 |
| Empty | 표시할 저장소 데이터가 없을 때 안내 메시지 표시 |

단순히 API 데이터를 가져오는 것뿐 아니라 요청 상태에 따라 화면이 달라지는 구조를 구현했습니다.

### 3-5. Contact 폼 유효성 검사

이름, 이메일, 메시지를 입력할 수 있는 연락처 폼을 구현했습니다.

**구현 내용**

- 필수 입력값 검사
- 입력값 앞뒤 공백 제거
- 이메일 형식 검사
- 입력 중 실시간 유효성 검사
- 각 입력 필드별 오류 메시지 표시
- 오류가 발생한 입력란의 테두리 스타일 변경
- 모든 입력값이 유효할 경우 성공 메시지 표시
- 성공 처리 후 입력 폼 초기화

> 현재 Contact 폼은 프런트엔드 입력 검증과 성공 메시지 표시 기능을 구현한 상태입니다. 실제 이메일을 전송하는 백엔드 또는 외부 메일 서비스는 연결하지 않았습니다.

## 4. 사용 기술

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

외부 프런트엔드 프레임워크 없이 순수 HTML, CSS, JavaScript로 구현했습니다.

## 5. 프로젝트 폴더 구조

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
   └─ profile.jpg
```

| 파일 및 폴더 | 역할 |
|---|---|
| `index.html` | 웹페이지의 전체 HTML 구조 |
| `css/style.css` | 디자인, 레이아웃, 반응형 스타일 |
| `js/main.js` | 이벤트 처리, API 요청, 화면 렌더링 |
| `images/` | 프로필 및 이미지 리소스 |
| `README.md` | 프로젝트 설명 및 문서 |

## 6. 주요 동작 흐름

이 프로젝트에서는 사용자 이벤트나 외부 데이터 요청에 따라 상태가 변경되고, 변경된 상태를 바탕으로 화면을 업데이트하는 구조를 구현했습니다.

### 6-1. 다크 모드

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

### 6-2. GitHub API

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

### 6-3. Contact 폼

```text
사용자 입력
      ↓
입력값 공백 제거 및 검사
      ↓
실시간 유효성 확인
      ↓
오류가 있으면
해당 필드에 오류 메시지 표시
      ↓
모든 입력값이 유효하면
성공 메시지 표시 및 폼 초기화
```

### 6-4. 모바일 메뉴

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

## 7. 테스트 및 검증 결과

구현한 기능을 브라우저에서 직접 실행하며 테스트했습니다.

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

## 8. 실행 방법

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

브라우저에서 웹페이지가 열리면 확인할 수 있습니다.

## 9. 배포

GitHub Pages를 이용해 정적 웹사이트를 배포했습니다.

**배포 설정**

| 항목 | 설정 |
|---|---|
| Source | Deploy from a branch |
| Branch | main |
| Folder | / (root) |
| HTTPS | 적용 |

**배포 주소**

[https://jokersmile86.github.io/webportfolio/](https://jokersmile86.github.io/webportfolio/)

GitHub 저장소의 Settings → Pages에서 배포 소스를 설정했으며, 실제 배포된 주소에 접속해 웹사이트 표시를 확인했습니다.

## 10. 프로젝트를 통해 학습한 내용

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

---

**프로젝트 저장소:** https://github.com/jokersmile86/webportfolio

**Live Demo:** https://jokersmile86.github.io/webportfolio/