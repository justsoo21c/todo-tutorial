# Todo Tutorial

[Claude Code Playbook](https://docs.claude-hunt.com) 강의에서 작은 할 일 앱을 직접 만들어 보며 Claude Code 쓰는 법을 배우는 연습용 저장소입니다.

## 관련 링크

- 강의 본문: https://docs.claude-hunt.com
- 수강생 결과물 공유: https://claude-hunt.com

## 기술 스택

- Next.js 16 (App Router, Turbopack)
- React 19
- Tailwind CSS v4
- shadcn/ui (radix-maia 스타일, taupe 베이스)
- TypeScript / ESLint / Prettier
- 패키지 매니저: bun 1.3.6

## 시작하기

### 1. 필요한 도구 설치

| 도구    | 버전                 | 확인 명령        | 설치                |
| ------- | -------------------- | ---------------- | ------------------- |
| Git     | 아무 최신 버전       | `git --version`  | https://git-scm.com |
| Node.js | 20.9 이상 (LTS 권장) | `node --version` | https://nodejs.org  |
| bun     | 1.3.6 이상           | `bun --version`  | https://bun.sh      |

> `bun dev`가 실행하는 Next.js 개발 서버는 내부적으로 Node.js 위에서 돌아갑니다. bun만 설치하고 Node.js가 없으면 개발 서버가 뜨지 않으니 둘 다 설치하세요.

각 확인 명령을 실행했을 때 버전 번호가 나오면 준비된 것입니다.

### 2. 저장소 받기

```bash
git clone https://github.com/justsoo21c/todo-tutorial.git
cd todo-tutorial
```

### 3. 의존성 설치

```bash
bun install
```

처음에는 패키지 700여 개를 받느라 1분 정도 걸릴 수 있습니다. 끝에 `N packages installed`가 나오면 성공입니다.

### 4. 개발 서버 실행

```bash
bun dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000) 을 열면 "오늘의 할 일" 화면이 보입니다. 코드를 고치면 화면이 자동으로 새로 고쳐집니다.

- 서버를 끄려면 터미널에서 `Ctrl + C`를 누릅니다.
- 3000번 포트를 이미 다른 프로그램이 쓰고 있으면 Next.js가 다른 포트(예: 3001)를 고르고 터미널에 주소를 알려 줍니다. 터미널에 나온 `Local:` 주소로 접속하세요.

### 5. 잘 설치됐는지 확인 (선택)

```bash
bun run test       # 테스트 실행 (Vitest)
bun run lint       # ESLint 검사
bun run typecheck  # 타입 검사 (tsc --noEmit)
```

세 명령이 모두 오류 없이 끝나면 개발 준비가 끝난 것입니다.

### 자주 쓰는 스크립트

```bash
bun dev             # 개발 서버 (http://localhost:3000)
bun run test        # 테스트 한 번 실행
bun run test:watch  # 파일이 바뀔 때마다 테스트 다시 실행
bun run lint        # ESLint
bun run typecheck   # tsc --noEmit
bun run format      # Prettier로 .ts/.tsx 파일 포맷팅 (파일이 실제로 고쳐집니다)
bun run build       # 프로덕션 빌드 (.next 폴더 생성)
bun run start       # 빌드 결과 실행 — 먼저 bun run build 필요
```

## 레슨별 시작 브랜치

레슨마다 시작 시점의 코드를 `lesson/<레슨 이름>` 브랜치로 제공합니다. 레슨 본문이 안내하는 브랜치로 바꾼 뒤 따라가세요.

```shell
git checkout lesson/claude-md
```

## 컴포넌트 추가

shadcn/ui 컴포넌트는 다음과 같이 추가합니다.

```bash
bunx --bun shadcn@latest add button
```

`components/ui` 디렉토리에 컴포넌트가 추가됩니다.

## 컴포넌트 사용

```tsx
import { Button } from "@/components/ui/button";
```
