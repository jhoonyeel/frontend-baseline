# Optional Project Settings

범용 baseline에는 포함하지 않지만,
프로젝트의 기술 스택이나 도구에 따라 적용할 가치가 있는 설정을 기록한다.

## TypeScript

프로젝트에 TypeScript가 로컬 의존성으로 설치되어 있다면
VS Code의 TypeScript Language Service도 프로젝트 버전을 사용하도록 맞춘다.

`.vscode/settings.json`

```json
{
  "typescript.tsdk": "node_modules/typescript/lib",
  "typescript.enablePromptUseWorkspaceTsdk": true
}
```

### 목적

VS Code에 내장된 TypeScript와 프로젝트에서 사용하는 TypeScript 버전 차이로 인해
타입 분석과 IntelliSense 결과가 달라지는 것을 줄인다.

### Baseline에 포함하지 않는 이유

JavaScript 프로젝트에는 필요하지 않은 TypeScript 전용 설정이기 때문이다.

## Prettier

프로젝트가 Prettier를 사용하는 경우 저장 시 자동 포맷팅을 적용할 수 있다.

`.vscode/settings.json`

```json
{
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "editor.formatOnSave": true
}
```

Prettier 설정과 의존성은 프로젝트의 초기화 도구 또는 프로젝트 자체 설정에서 관리한다.

## ESLint

프로젝트가 ESLint를 사용하는 경우 저장 시 자동 수정이 필요하면 추가한다.

`.vscode/settings.json`

```json
{
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": "explicit"
  }
}
```

ESLint 설정 및 플러그인은 프로젝트의 기술 스택에 따라 달라지므로 baseline에서는 관리하지 않는다.