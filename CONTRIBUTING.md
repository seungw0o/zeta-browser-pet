# 컨벤션

이 프로젝트에서 지키는 코드, 커밋, 브랜치 규칙입니다.

## 커밋

[Conventional Commits](https://www.conventionalcommits.org/ko/v1.0.0/)를 간단하게 씁니다.

```
타입: 무엇을 했는지
```

- 설명은 한국어로 써도 됩니다.
- 커밋 하나에는 한 가지 변경만 담습니다.

타입:

- `feat`: 새 기능
- `fix`: 버그 수정
- `refactor`: 동작은 그대로 두고 구조만 바꿈
- `style`: 포맷만 바꿈 (동작, 구조 변화 없음)
- `docs`: 문서
- `chore`: 설정, 패키지, 빌드
- `test`: 테스트

예시:

```
chore: WXT 기본 세팅
feat: 펫 클릭 시 놀람 상태 추가
fix: 새로고침 후 펫 방향이 반대로 보이는 문제 수정
```

## 브랜치

- `develop`: 개발 기본 브랜치. 모든 PR은 여기로 올립니다.
- `main`: 제출용. 제출할 때 `develop`을 합칩니다.
- 작업 브랜치: `타입/이슈번호-짧은-설명`. 이슈가 없는 작업은 `타입/짧은-설명`
  - 예: `feat/4-click-reaction`, `fix/12-facing-on-reload`, `chore/setup`

## 이슈

- `feat`, `fix`처럼 동작이 바뀌는 작업은 이슈를 먼저 만듭니다.
- `refactor`, `chore`, `docs`, `style`처럼 동작이 바뀌지 않는 작업은 이슈 없이 PR만 올립니다.

## PR

- PR 제목은 커밋과 같은 형식(`타입: 무엇을 했는지`)으로 쓰고, 타입과 같은 라벨을 답니다.
- 이슈 하나에 PR 하나. PR 설명은 `.github/pull_request_template.md`를 따릅니다.
- 머지 전에 `pnpm compile`, `pnpm lint`, `pnpm build`가 통과해야 하고, 크롬에서 직접 확인합니다.
- 커밋은 squash 하지 않고 그대로 머지합니다.

## 코드

포맷은 Prettier, 린트는 ESLint(추천 규칙)에 맡깁니다. 커밋 전에 `pnpm format`, `pnpm lint`를 돌립니다.

이름:

- 변수, 함수: `camelCase`
- 타입: `PascalCase`
- 상수: `UPPER_SNAKE_CASE`, 단위가 있으면 이름 끝에 붙입니다. 예: `SLEEP_AFTER_MS`, `DRAG_THRESHOLD_PX`
- 파일: `kebab-case.ts`. 파일 하나에는 역할 하나만 둡니다.
- 용어: 화면에 떠 있는 것은 펫(`pet`), 그 펫이 누구인지는 캐릭터(`character`)라고 씁니다.

작성:

- class 대신 함수를 씁니다.
- `entrypoints/`의 WXT 진입점 말고는 `export default`를 쓰지 않습니다.
- 주석은 한국어로, 코드만 보고는 알 수 없는 "왜"를 적습니다.
