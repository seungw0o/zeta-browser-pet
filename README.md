# zeta 브라우저 펫

브라우저 화면 위에 작은 펫을 띄워 두고 함께 지내는 크롬 확장 프로그램입니다. 지금은 기본 세팅 단계로, 팝업 화면만 있습니다.

## 실행 방법

필요한 버전: Node.js 24, pnpm 10

```bash
pnpm i
pnpm dev     # 개발 모드: 크롬이 열리고 확장 프로그램이 자동으로 로드됨
pnpm build   # 배포용 빌드: .output/chrome-mv3 에 결과물 생성
```

빌드한 결과물을 크롬에 직접 로드하려면:

1. `chrome://extensions` 접속
2. 오른쪽 위 "개발자 모드" 켜기
3. "압축해제된 확장 프로그램을 로드합니다"를 누르고 `.output/chrome-mv3` 폴더 선택

## 스크립트

| 명령어         | 설명                                    |
| -------------- | --------------------------------------- |
| `pnpm dev`     | 개발 서버 실행 (코드 수정 시 자동 반영) |
| `pnpm build`   | 크롬용 빌드                             |
| `pnpm zip`     | 빌드 후 웹스토어 업로드용 zip 생성      |
| `pnpm compile` | TypeScript 타입 검사                    |
| `pnpm lint`    | ESLint 검사                             |
| `pnpm format`  | Prettier로 코드 정리                    |

## 폴더 구조

```
.
├── entrypoints/
│   └── popup/
│       └── index.html   # 툴바 아이콘을 누르면 뜨는 팝업
├── public/
│   └── icon/            # 확장 프로그램 아이콘
├── .github/             # 이슈/PR 템플릿
├── wxt.config.ts        # WXT 설정 (manifest 이름, 권한 등)
├── eslint.config.js     # ESLint 설정
├── tsconfig.json        # TypeScript 설정
└── package.json
```

코드, 커밋, 브랜치 규칙은 [CONTRIBUTING.md](./CONTRIBUTING.md)를 따릅니다.

[WXT](https://wxt.dev) 프레임워크를 사용합니다. `entrypoints/` 안에 파일을 추가하면 WXT가 manifest에 자동으로 등록합니다.
