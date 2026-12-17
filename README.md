# zeta 브라우저 펫

브라우저 화면 위에 작은 펫을 띄워 두고 함께 지내는 크롬 확장 프로그램입니다. zeta에서 대화한 캐릭터를 팝업에서 고르면 모든 사이트에 펫으로 나타나고, 펫을 누르면 그 캐릭터와의 대화방으로 갈 수 있습니다.

![펫이 둥실거리고, 클릭하면 놀라고, 끌면 흔들리는 모습](./docs/demo.gif)

## 기능

- 팝업에서 zeta 대화 목록을 가져오면, 대화한 적 있는 캐릭터를 펫으로 고를 수 있습니다. 대화 내용은 읽지 않습니다.
- 고른 캐릭터가 모든 사이트 위에 펫으로 떠서 둥실거립니다.
- 펫을 클릭하면 놀란 표정을 짓고 "대화하러 가기" 버튼이 나옵니다. 누르면 그 캐릭터와의 zeta 대화방이 열립니다.
- 펫을 끌어서 옮길 수 있고, 옮긴 자리는 저장되어 다른 탭에도 반영됩니다.
- 팝업의 "펫 보이기" 스위치로 펫을 숨겼다가 다시 불러올 수 있습니다.
- 운영체제에서 동작 줄이기를 켠 사용자에게는 펫이 움직이지 않습니다.

## 빌드 없이 써 보기

1. [Releases](https://github.com/seungw0o/zeta-browser-pet/releases/latest)에서 `-chrome.zip`으로 끝나는 파일을 내려받아 압축을 풉니다.
2. `chrome://extensions`에 접속해 오른쪽 위 "개발자 모드"를 켭니다.
3. "압축해제된 확장 프로그램을 로드합니다"를 누르고 압축을 푼 폴더를 선택합니다.

설치한 뒤에는 아래 [써 보는 방법](#써-보는-방법)을 따라 하면 됩니다.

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

## 써 보는 방법

1. zeta에서 이브, 헤이즈, 이 겸 중 한 캐릭터와 대화합니다.
2. 툴바의 확장 아이콘을 눌러 팝업을 열고 "zeta 대화 목록 가져오기"를 누릅니다.
3. 팝업에서 캐릭터를 고르면 열려 있는 페이지에 펫이 나타납니다.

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
│   ├── background.ts    # 설치하거나 다시 로드하면 열려 있던 탭에 펫을 넣음
│   ├── pet.content/     # 모든 사이트에 펫을 띄움
│   ├── rooms.content/   # zeta 대화 목록을 읽고, 방이 안 열리면 안내
│   └── popup/           # 툴바 아이콘을 누르면 뜨는 팝업
├── utils/               # 팝업과 content script가 같이 쓰는 코드
├── public/
│   ├── assets/          # 캐릭터 이미지, 팝업 폰트
│   └── icon/            # 확장 프로그램 아이콘
├── docs/                # README에 넣은 데모 GIF
├── .github/             # 이슈/PR 템플릿
├── wxt.config.ts        # WXT 설정 (manifest 이름, 권한 등)
├── eslint.config.js     # ESLint 설정
├── tsconfig.json        # TypeScript 설정
└── package.json
```

코드, 커밋, 브랜치 규칙은 [CONTRIBUTING.md](./CONTRIBUTING.md)를 따릅니다.

[WXT](https://wxt.dev) 프레임워크를 사용합니다. `entrypoints/` 안에 파일을 추가하면 WXT가 manifest에 자동으로 등록합니다.
