# blog-FE 코드 분석

## 개요
- **프로젝트명**: `blog-fe` (package.json 기준)
- **목적**: FastAPI 백엔드에서 데이터를 받아오는 개인 블로그 프론트엔드 (App.jsx 문구 기준: "여기에 FastAPI 데이터를 불러올 예정입니다.")
- **현재 상태**: Vite + React 스캐폴드(`npm create vite`) 직후 단계. 실질적인 블로그 기능(라우팅, API 호출, 컴포넌트 분리 등)은 아직 구현되지 않음.

## 기술 스택
| 영역 | 사용 기술 | 버전 |
|---|---|---|
| UI 프레임워크 | React | ^19.2.8 |
| 빌드 도구 | Vite | ^8.2.0 |
| 플러그인 | @vitejs/plugin-react | ^6.0.4 |
| 린트 | ESLint (flat config) | ^10.8.0 |
| 언어 | JavaScript (JSX), 타입 정의만 `@types/react` 존재 (TS 미사용) |

`package.json`에 `dev`, `build`, `lint`, `preview` 스크립트만 정의되어 있고, 테스트 스크립트나 상태관리/라우팅/HTTP 클라이언트(axios 등) 의존성은 없음.

## 디렉토리 구조
```
.
├── index.html            # Vite 엔트리 HTML, #root에 React 마운트
├── vite.config.js        # 기본 설정 (react 플러그인만 등록)
├── eslint.config.js       # flat config, react-hooks/react-refresh 규칙 포함
├── public/
│   ├── favicon.svg
│   └── icons.svg
└── src/
    ├── main.jsx           # React 진입점 (StrictMode + createRoot)
    ├── App.jsx            # 루트 컴포넌트 (현재 정적 문구만 렌더링)
    ├── App.css            # Vite 기본 템플릿 스타일 (미사용 상태)
    ├── index.css          # 전역 스타일 (라이트/다크 테마 변수 포함)
    └── assets/
        ├── hero.png
        ├── react.svg
        └── vite.svg
```

## 주요 파일 분석

### `src/main.jsx`
React 19의 `createRoot` API로 `#root`에 `<App />`을 `StrictMode`로 마운트하는 표준 부트스트랩 코드. `index.css`만 임포트.

### `src/App.jsx`
```jsx
function App() {
  return (
    <div>
      <h1>나만의 블로그 프론트엔드 🚀</h1>
      <p>여기에 FastAPI 데이터를 불러올 예정입니다.</p>
    </div>
  )
}
```
아직 상태(`useState`), 데이터 페칭(`fetch`/`axios`), 라우팅이 전혀 없는 자리표시자(placeholder) 컴포넌트. `App.css`를 import하지 않아 해당 CSS는 현재 어디에서도 적용되지 않음.

### `src/App.css` (미사용)
Vite 기본 템플릿의 `.hero`, `#next-steps`, `#docs`, `.ticks` 등 데모용 랜딩 페이지 스타일이 그대로 남아있음. `App.jsx`가 이 클래스를 전혀 사용하지 않으므로 죽은 CSS(dead code) 상태 — 추후 정리 또는 실제 블로그 UI용 스타일로 교체 필요.

### `src/index.css`
CSS 커스텀 프로퍼티로 라이트/다크 테마 팔레트(`--text`, `--bg`, `--accent` 등)를 정의하고 `prefers-color-scheme: dark`에 대응. `#root`를 최대 1126px 폭의 중앙 정렬 레이아웃으로 고정하는 등, 이 역시 Vite 기본 템플릿의 랜딩 페이지 레이아웃을 그대로 사용 중 (블로그에 맞는 커스터마이징 전 단계).

### `eslint.config.js`
Flat config 기반. `js.configs.recommended` + `eslint-plugin-react-hooks`(flat/recommended) + `eslint-plugin-react-refresh`(vite) 조합으로 React 훅 규칙과 HMR 안전성을 검사. `dist`는 린트 대상에서 제외.

### `vite.config.js`
`@vitejs/plugin-react`만 등록된 최소 설정. 프록시, alias, env 설정 등은 없음 — 즉 FastAPI 백엔드와 통신 시 CORS를 백엔드 쪽에서 처리하거나, 추후 `server.proxy` 설정이 필요할 수 있음.

### `public/`
`favicon.svg`, `icons.svg` 두 개의 정적 자산만 존재. `icons.svg`는 아직 코드 어디에서도 참조되지 않음(확인 필요 시 SVG 스프라이트 아이콘 세트로 추정).

## 특이사항 / 다음 단계 제안
1. **미사용 코드**: `App.css`는 임포트되지 않아 죽은 파일. 실제 블로그 UI 작업 시 삭제하거나 재작성 필요.
2. **API 연동 미구현**: FastAPI 연동을 위한 HTTP 클라이언트, 환경변수(`.env`의 API base URL 등), 에러/로딩 상태 처리가 전혀 없음.
3. **라우팅 부재**: 게시글 목록/상세 등 여러 페이지가 필요한 블로그 특성상 `react-router` 등 라우팅 라이브러리 도입이 필요해 보임.
4. **테스트 부재**: 단위/컴포넌트 테스트 설정(Vitest 등)이 없음.
5. **TypeScript 미사용**: `@types/react`만 devDependencies에 있고 실제 `.ts/.tsx` 파일은 없음 — 순수 JS 프로젝트.

종합하면, 이 저장소는 아직 "Hello World" 수준의 Vite+React 스캐폴드이며, 블로그 프론트엔드로서 실질적인 기능(라우팅, API 연동, 컴포넌트 구조)은 앞으로 구현해야 할 상태입니다.
