# 나를 소개하는 반응형 포트폴리오 웹사이트

> 순수 HTML, CSS, JavaScript로 포트폴리오 웹사이트를 제작하는 프로젝트입니다. DOM 조작, 이벤트 처리, 비동기 API 호출, localStorage를 이용한 상태 저장 및 화면 렌더링 흐름을 직접 구현합니다.

## 1. 프로젝트 소개

이 프로젝트는 단순히 화면을 꾸미는 데서 끝나지 않고, 사용자의 행동과 외부 데이터에 따라 웹페이지가 어떻게 변화하는지 이해하고 구현하는 것을 목표로 합니다.

**주요 구현 목표**

- 모바일·태블릿·데스크톱에 대응하는 반응형 포트폴리오
- Hero, About, Skills, Projects, Contact, Footer 섹션
- 햄버거 메뉴와 다크 모드
- 부드러운 스크롤 및 스크롤 애니메이션
- Contact 폼 입력값 검증 및 오류 안내
- GitHub API를 이용한 공개 저장소 목록 표시
- API 로딩·성공·실패·빈 데이터 상태 처리
- API 요청 실패 시 재시도 기능
- localStorage를 이용한 다크 모드 설정 저장 및 복원
- GitHub Pages 배포

## 2. 개발 환경 및 사용 기술

| 구분 | 사용 기술 |
|---|---|
| 마크업 | HTML5 |
| 스타일 | CSS3 |
| 프로그래밍 | JavaScript ES6+ |
| 비동기 통신 | Fetch API, async/await |
| 브라우저 저장소 | localStorage |
| 화면 애니메이션 | Intersection Observer |
| 버전 관리 | Git, GitHub |
| 개발 도구 | Visual Studio Code |
| 로컬 실행 | Live Server |
| 배포 | GitHub Pages (예정) |

React, Vue, jQuery, Bootstrap, Tailwind CSS 등의 외부 프레임워크나 라이브러리는 사용하지 않습니다.

## 3. 프로젝트 폴더 구조

```text
portfolio/
├─ index.html
├─ README.md
├─ css/
│  └─ style.css
├─ js/
│  └─ main.js
└─ images/
   └─ profile.jpg
```

- `index.html`: 웹페이지의 전체 구조
- `css/style.css`: 디자인, 레이아웃, 반응형 스타일
- `js/main.js`: 메뉴, 테마, 스크롤, 폼, API 기능
- `images/`: 프로필 이미지 등 웹페이지에 사용할 이미지
- `README.md`: 프로젝트 설명 및 진행 기록

※ `profile.jpg`는 실제 이미지 파일을 준비한 뒤 추가합니다.

## 4. 구현 기능

### 4-1. HTML 시맨틱 구조

페이지의 콘텐츠를 역할에 따라 구분했습니다.

| 요소 | 역할 |
|---|---|
| `header` | 로고, 내비게이션, 테마 버튼, 모바일 메뉴 |
| `main` | 주요 콘텐츠 영역 |
| `section#hero` | 인사말과 주요 이동 버튼 |
| `section#about` | 프로필 이미지와 자기소개 |
| `section#skills` | 기술 스택 소개 |
| `section#projects` | GitHub 저장소 목록 |
| `section#contact` | 연락처 입력 폼 |
| `footer` | 저작권 및 외부 링크 |

HTML과 CSS, JavaScript를 별도 파일로 분리하고 JavaScript는 `defer` 속성으로 연결했습니다.

**구현 상태: 완료**

### 4-2. CSS 디자인 및 반응형 레이아웃

- CSS 변수(`:root`)를 이용한 색상과 공통 스타일 관리
- Flexbox를 이용한 헤더 및 콘텐츠 배치
- Grid를 이용한 프로젝트 카드 배치
- 버튼과 카드의 hover 및 transition 효과
- 미디어 쿼리를 이용한 화면 크기별 레이아웃 조정
- 다크 모드에 대응하는 색상 변수 구성

**구현 상태: 완료**

### 4-3. JavaScript 인터랙션

| 기능 | 구현 내용 | 상태 |
|---|---|---|
| 햄버거 메뉴 | 모바일 메뉴 열기·닫기 | 완료 |
| 메뉴 자동 닫기 | 메뉴 항목 선택 시 메뉴 닫기 | 완료 |
| 부드러운 스크롤 | 섹션 링크 이동 | 완료 |
| 스크롤 탑 | 버튼 클릭 시 페이지 최상단 이동 | 완료 |
| 스크롤 탑 표시 | 일정 스크롤 이후 버튼 표시 | 완료 |
| 헤더 스타일 | 스크롤 위치에 따라 헤더 스타일 변경 | 완료 |
| 다크 모드 | Light / Dark 테마 전환 | 완료 |
| 스크롤 애니메이션 | Intersection Observer 활용 | 완료 |

### 4-4. 다크 모드 및 localStorage

다크 모드 버튼을 누르면 페이지의 테마가 변경됩니다.

테마 설정은 `localStorage`에 저장하여 새로고침 후에도 유지되도록 구현했습니다.

**동작 흐름**

1. 페이지가 열리면 localStorage에서 저장된 테마를 확인합니다.
2. 저장된 테마가 있으면 해당 테마를 적용합니다.
3. 저장된 값이 없다면 기본 Light 테마를 적용합니다.
4. 다크 모드 버튼을 누르면 현재 테마를 반전합니다.
5. 변경된 테마를 localStorage에 저장합니다.

**사용한 주요 기술**

- `document.body.dataset.theme`
- `localStorage.getItem()`
- `localStorage.setItem()`
- `addEventListener()`

**구현 상태: 완료**

### 4-5. GitHub API 연동

GitHub REST API를 이용하여 공개 저장소 목록을 가져옵니다.

**요청 주소**

```text
https://api.github.com/users/jokersmile86/repos?sort=updated&per_page=6
```

**구현 내용**

- `fetch()`를 이용한 GitHub API 요청
- `async/await`를 이용한 비동기 처리
- `response.ok`를 이용한 HTTP 응답 확인
- 저장소 이름, 설명, 주요 언어 표시
- GitHub 저장소 바로가기 링크 생성
- JavaScript DOM 메서드를 이용한 저장소 카드 생성
- API 요청 결과에 따른 Projects 영역 업데이트
- 요청 실패 시 재시도 버튼 표시

**API 상태별 처리**

| 상태 | 처리 내용 | 구현 및 테스트 |
|---|---|---|
| Loading | 저장소를 불러오는 중이라는 문구 표시 | 완료 |
| Success | 공개 저장소를 카드 형태로 표시 | 완료 |
| Error | 요청 실패 시 오류 안내 표시 | 완료 |
| Empty | 공개 저장소가 없을 때 안내 표시 | 완료 |
| Retry | 버튼을 눌러 API 요청 다시 실행 | 완료 |

**테스트 방법**

- Loading: 개발자 도구의 Network 탭에서 Slow 3G로 설정하여 확인
- Success: 정상적인 네트워크 환경에서 저장소 카드 표시 확인
- Error: 개발자 도구에서 네트워크를 Offline으로 설정하여 오류 안내 확인
- Empty: API 응답 데이터를 임시로 빈 배열로 변경하여 빈 목록 안내 확인
- Retry: 네트워크를 복구한 후 재시도 버튼을 눌러 저장소가 다시 표시되는지 확인

※ Empty 상태 테스트 후 임시 변경 코드를 원래대로 복구하고 정상적으로 저장소가 표시되는 것까지 확인했습니다.

현재 저장소 목록은 최근 업데이트 순서로 최대 6개까지 표시합니다.

**구현 상태: 완료**

### 4-6. Contact 폼 유효성 검사

이름, 이메일, 메시지를 입력받고 제출 전에 입력값을 검사합니다.

**구현 내용**

- 이름·이메일·메시지 필수 입력 확인
- `trim()`을 이용한 앞뒤 공백 제거
- 정규식을 이용한 이메일 형식 검사
- `event.preventDefault()`를 이용한 기본 제출 동작 방지
- 입력 필드별 오류 메시지 표시
- 입력 중 실시간 유효성 검사
- 잘못된 입력란에 오류 테두리 표시
- 정상 입력 시 성공 메시지 표시
- 정상 입력 후 폼 초기화

**입력값 검사 방식**

| 입력 항목 | 검사 조건 | 오류 안내 |
|---|---|---|
| 이름 | 빈 값 또는 공백만 입력 | 이름을 입력해 주세요. |
| 이메일 | 빈 값 입력 | 이메일을 입력해 주세요. |
| 이메일 | 올바르지 않은 이메일 형식 | 올바른 이메일 주소를 입력해 주세요. |
| 메시지 | 빈 값 또는 공백만 입력 | 메시지를 입력해 주세요. |

입력값이 올바르지 않으면 해당 필드에 오류 메시지와 시각적 표시를 적용합니다. 입력값을 수정하면 실시간으로 유효성을 다시 검사합니다.

※ 현재는 브라우저에서 입력값을 검사하고 결과 메시지를 보여주는 단계입니다. 실제 이메일 전송 기능은 포함하지 않습니다.

**구현 상태: 완료**

## 5. 이벤트 → 상태 변경 → 화면 렌더링 흐름

이번 프로젝트에서 중요하게 다루는 개념은 사용자의 행동이나 API 응답에 따라 화면이 바뀌는 과정입니다.

| 기능 | 이벤트 | 상태 변화 | 화면 업데이트 |
|---|---|---|---|
| 다크 모드 | 테마 버튼 클릭 | Light ↔ Dark | 전체 테마 변경 |
| GitHub API | 페이지 로드 및 재시도 클릭 | Loading → Success / Empty / Error | Projects 영역 변경 |
| Contact 폼 | 입력 및 제출 | 유효 / 무효 | 필드별 오류 및 결과 메시지 |
| 모바일 메뉴 | 메뉴 버튼 클릭 | 열림 ↔ 닫힘 | 메뉴 표시 변경 |
| 스크롤 애니메이션 | 요소가 화면에 진입 | 표시 상태 변경 | 애니메이션 적용 |

**주요 기능의 동작 흐름**

#### ① 다크 모드

```text
테마 버튼 클릭
      ↓
현재 테마 확인
      ↓
Light ↔ Dark 변경
      ↓
body의 data-theme 변경
      ↓
CSS 변수에 따라 화면 색상 변경
      ↓
localStorage에 테마 저장
```

#### ② GitHub API

```text
페이지 로드 또는 재시도 버튼 클릭
      ↓
Loading 상태 표시
      ↓
GitHub API 요청
      ↓
응답 결과 확인
      ↓
 ┌─────────┬─────────┬─────────┐
Success    Empty     Error
   ↓         ↓         ↓
저장소 카드  빈 목록    오류 안내
표시         안내      및 재시도 버튼
```

#### ③ Contact 폼

```text
사용자 입력
      ↓
input 이벤트 발생
      ↓
입력값 유효성 검사
      ↓
유효 / 무효 판단
      ↓
오류 메시지 및 입력란 스타일 업데이트
      ↓
폼 제출 시 전체 항목 재검사
      ↓
성공 또는 오류 메시지 표시
```

이 프로젝트에서는 별도의 프레임워크 상태 관리 기능을 사용하지 않고 JavaScript의 변수, DOM 속성, 클래스, 입력값 등을 이용해 상태를 관리합니다.

이벤트를 등록하고, 상태를 변경하고, 변경된 상태에 맞춰 화면을 업데이트하는 흐름을 직접 구현하는 것이 핵심 학습 목표입니다.

## 6. 진행 상황

| 단계 | 작업 내용 | 진행 상태 |
|---|---|---|
| 1 | GitHub 저장소 생성 및 Clone | 완료 |
| 2 | 프로젝트 폴더 및 파일 구성 | 완료 |
| 3 | HTML 시맨틱 구조 작성 | 완료 |
| 4 | CSS 기본 디자인 및 반응형 레이아웃 | 완료 |
| 5 | JavaScript 메뉴 및 스크롤 기능 | 완료 |
| 6 | 다크 모드 및 localStorage | 완료 |
| 7 | Intersection Observer 애니메이션 | 완료 |
| 8 | GitHub API 연동 및 상태별 처리 | 완료 |
| 9 | Contact 폼 유효성 검사 및 오류 표시 | 완료 |
| 10 | API 재시도 기능 및 상태 테스트 | 완료 |
| 11 | 이벤트 → 상태 변경 → 렌더링 흐름 정리 | 완료 |
| 12 | 기능별 최종 테스트 | 진행 예정 |
| 13 | README 및 증빙 자료 정리 | 진행 예정 |
| 14 | GitHub Pages 배포 | 예정 |

## 7. 앞으로 보완할 작업

### 최종 기능 테스트

- [ ] 데스크톱·태블릿·모바일 화면 확인
- [ ] 다크 모드와 새로고침 후 테마 유지 확인
- [ ] 모바일 메뉴 열기·닫기 및 자동 닫기 확인
- [ ] Contact 폼의 정상 입력 및 오류 입력 재확인
- [ ] GitHub API 상태별 처리 및 재시도 재확인
- [ ] 브라우저 개발자 도구 콘솔 오류 확인

### 화면 및 제출 자료 정리

- [ ] 데스크톱 화면 스크린샷
- [ ] 모바일 화면 스크린샷
- [ ] 다크 모드 화면 스크린샷
- [ ] GitHub API 상태별 테스트 증빙 정리
- [ ] 주요 기능 및 사용 기술 설명 정리
- [ ] 테스트 결과 및 알려진 제한 사항 정리

### 배포

- [ ] GitHub Pages 설정
- [ ] GitHub Pages 배포
- [ ] 배포 URL에서 실제 동작 확인
- [ ] README에 배포 URL 추가

## 8. Git 작업 기록

작업 단위별로 커밋하여 변경 이력을 관리합니다.

```bash
git status
git add .
git commit -m "작업 내용"
git push origin main
```

**커밋 메시지 예시**

```text
chore: initialize portfolio project structure
feat: add semantic portfolio sections
style: add responsive portfolio layout
feat: implement navigation and dark mode
feat: add scroll animations
feat: validate contact form
feat: load GitHub repositories
feat: add GitHub API retry and state handling
feat: improve contact form validation
docs: update project README
```

## 9. 제출 전 정리 항목

- [ ] GitHub 저장소 URL
- [ ] GitHub Pages 배포 URL
- [ ] 데스크톱 화면 스크린샷
- [ ] 모바일 화면 스크린샷
- [ ] 다크 모드 화면 스크린샷
- [ ] 주요 기능 및 사용 기술 설명
- [ ] GitHub API 상태별 처리 방식 설명
- [ ] API 재시도 기능 설명
- [ ] Contact 폼 유효성 검사 설명
- [ ] 이벤트 → 상태 변경 → 렌더링 흐름 설명
- [ ] 테스트 결과 및 알려진 제한 사항

---

**진행 원칙**

한 번에 모든 기능을 구현하지 않습니다. 기능을 하나씩 추가하고 브라우저에서 직접 실행해 확인한 뒤 다음 단계로 넘어갑니다.

이번 프로젝트는 순수 HTML, CSS, JavaScript를 이용해 웹페이지의 구조뿐 아니라 실제 동작 원리까지 이해하는 것을 목표로 합니다.