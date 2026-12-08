# Frontend Baseline

프론트엔드 프로젝트에 공통으로 사용하는 최소 개발 환경 설정을 적용합니다.

Vite, Next.js 등의 프로젝트 구조나 ESLint, Prettier 설정에는 관여하지 않고, 프로젝트와 무관하게 반복해서 사용하는 환경 설정만 관리합니다.

## Usage

프로젝트 루트에서 실행합니다.

```bash
npx @jhoonyeel/frontend-baseline
```

기존 파일이 존재하면 기본적으로 덮어쓰지 않습니다.

강제로 다시 적용하려면:

```bash
npx @jhoonyeel/frontend-baseline --force
```

적용되는 파일:

```text
.editorconfig
.gitattributes
.nvmrc
.vscode/settings.json
```

## Baseline

### `.editorconfig`

에디터 공통 텍스트 작성 규칙을 정의합니다.

* UTF-8
* LF
* final newline
* space indentation
* 2 spaces

### `.gitattributes`

운영체제와 관계없이 Git에서 텍스트 파일의 LF 기준을 유지합니다.

### `.nvmrc`

프로젝트에서 사용할 Node.js 버전 기준을 정의합니다.

```bash
nvm install
nvm use
```

### `.vscode/settings.json`

VS Code에서만 사용하는 최소 workspace 설정을 관리합니다.

특정 formatter, linter 또는 기술 스택에 의존하는 설정은 포함하지 않습니다.

## Optional Settings

유용하지만 모든 프로젝트에 공통 적용하기 어려운 설정은 baseline에서 제외합니다.

* TypeScript workspace SDK
* Prettier 저장 시 포맷팅
* ESLint 저장 시 자동 수정

적용 방법은 [`docs/optional-settings.md`](./docs/optional-settings.md)에서 관리합니다.

## Scope

이 저장소는 보일러플레이트를 제공하지 않습니다.

다음 항목은 프로젝트 자체 또는 초기화 도구에서 관리합니다.

```text
React / Vue / Next.js
Vite
TypeScript
ESLint
Prettier
package.json
프로젝트 디렉터리 구조
```

> 기존 프론트엔드 프로젝트의 구조를 변경하지 않고, 공통으로 사용할 최소 개발 환경 기준만 적용합니다.
