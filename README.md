# 함께하개 · Together with Dog

화면 태그는 `src/templates/`의 HTML 파일에 있습니다. `index.html`은 외부 CSS 파일을 `<link>`로, JavaScript 파일을 `<script type="module" src="…">`로 불러옵니다. 브라우저의 DOM과 이벤트를 사용하며, Vite는 개발 서버와 파일 번들링을 담당합니다.

## 실행

```sh
npm ci
npm run dev
```

Supabase 프로젝트를 바꿀 때는 `VITE_SUPABASE_URL`과 `VITE_SUPABASE_ANON_KEY`를 로컬 환경 변수로 설정하세요. 입양 공고 조회는 배포된 Sites의 서버가 처리하며, 공식 API 인증키는 서버 환경 변수 `ANIMAL_GOV_SERVICE_KEY`로 설정합니다.

## 빌드

- `npm run build:sites`는 Sites에 배포할 화면과 공고 조회 서버를 `dist/`에 만듭니다.
- `npm run build`는 화면에 필요한 정적 파일만 만듭니다.

## 주요 파일

- `index.html`, `src/main.js`, `src/App.js`는 사이트를 열고 메뉴에 맞는 화면을 표시합니다.
- `src/index.css`는 화면 스타일을 정의합니다.
- `src/dom.js`는 DOM 생성과 화면 갱신을 처리합니다.
- `src/templates/`에는 화면별 HTML이 있습니다. 예를 들어 `RegisterPage.html`에는 로그인과 회원가입 폼의 `label`과 `input`이 있습니다.
- `src/components/`는 화면에 필요한 이벤트와 값을 해당 HTML에 연결합니다. HTML의 `data-bind`는 이벤트·속성, `<!--slot:숫자-->`는 글자나 목록이 들어갈 자리를 나타냅니다.
- `src/lib/`는 로그인 세션, Supabase 연결, 게시판 데이터를 처리합니다.
- `worker/index.js`는 공식 보호견 공고를 조회합니다.

GitHub Pages는 루트에서 배포합니다. `npm run build -- --base=/TogetherWithDog/`로 만든 정적 빌드가 저장된 공식 공고를 표시하며, 종료된 공고는 숨깁니다.
