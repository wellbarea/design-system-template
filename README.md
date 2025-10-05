# Turborepo Design System Starter

This is a community-maintained example. If you experience a problem, please submit a pull request with a fix. GitHub Issues will be closed.

# Design System Template (Turborepo)

Este repositório é um exemplo starter para criar um Design System em um monorepo gerenciado com Turborepo. O objetivo é fornecer uma base com Storybook, compilação com tsup, linting e um fluxo de release com Changesets.

## Principais ferramentas usadas

- 🏎 Turborepo — orquestra tarefas e builds em monorepos
- 🚀 React + TypeScript — biblioteca e tipagem para componentes
- 🛠 Tsup (esbuild) — empacotador rápido para bibliotecas
- 📖 Storybook (Vite) — ambiente de preview e documentação de componentes
- 🔁 Changesets + GitHub Actions — versão e publicação automatizadas

## Pré-requisitos

- Node.js (LTS recomendado)
- pnpm (workspace-aware) — instalar globalmente: `npm i -g pnpm`

## Como começar

1. Instale dependências:

```sh
pnpm install
```

2. Rodar o Storybook em modo desenvolvimento (docs/local):

```sh
pnpm dev --filter=docs...
# ou, a partir da raiz que já possui um script que roda tudo:
pnpm dev
```

3. Build (compila todos os pacotes, incluindo site do Storybook):

```sh
pnpm build
```

## Comandos úteis

- `pnpm dev` — executa pacotes em modo desenvolvimento (inclui Storybook)
- `pnpm build` — compila todos os pacotes (usa turborpo para paralelizar e cache)
- `pnpm lint` — roda ESLint em todos os pacotes
- `pnpm changeset` — cria um changeset para versionamento/publish
- `pnpm clean` — remove node_modules e dist (cada pacote executa seu script clean)

## Estrutura principal do monorepo

- `apps/docs` — site de documentação (Storybook)
- `packages/ui` — biblioteca de componentes React (compiled via tsup)
- `packages/icons` — fonte/icomoon e componente de ícones
- `packages/reset-css` — reset/base CSS processado com PostCSS
- `packages/tokens` — design tokens (Style Dictionary)
- `packages/typescript-config` — tsconfigs compartilhados
- `packages/eslint-config` — regras ESLint compartilhadas

## Dicas rápidas sobre a lib (`packages/ui`)

- Cada componente costuma ser um arquivo em `ui/src`.
- O `tsup` gera `dist/` com versões ESM/CJS e declarações de tipos (.d.ts).
- Garanta que novas exportações de componente estejam refletidas no `exports` do `package.json` do pacote (usa subpath exports para melhores resoluções).

## Exemplo de comando tsup usado internamente

```sh
tsup src/*.tsx --format esm,cjs --dts --external react
```

## Storybook

- Storybook está configurado para usar Vite e busca histórias dentro de `stories/`.
- Scripts fornecidos:
  - `pnpm dev` (inicia Storybook com hot-reload, normalmente em http://localhost:6006)
  - `pnpm build` (constrói site estático do Storybook)
  - `pnpm preview-storybook` (serve a versão estática gerada)

# Turborepo Design System Starter

This is a community-maintained example. If you experience a problem, please submit a pull request with a fix. GitHub Issues will be closed.

# Design System Template (Turborepo)

This repository is a starter template for building a Design System inside a Turborepo monorepo. It provides a baseline with Storybook, library compilation using tsup, linting, and an automated release flow driven by Changesets.

## Key tools included

- 🏎 Turborepo — orchestrates tasks and builds across the monorepo
- 🚀 React + TypeScript — UI library and type safety for components
- 🛠 Tsup (esbuild) — fast bundler for libraries
- 📖 Storybook (Vite) — interactive component playground and docs
- 🔁 Changesets + GitHub Actions — versioning and automated publishing

## Prerequisites

- Node.js (LTS recommended)
- pnpm (workspace-aware) — install globally: `npm i -g pnpm`

## Getting started

1. Install dependencies:

```sh
pnpm install
```

2. Run Storybook in development (docs/local):

```sh
pnpm dev --filter=docs...
# or, from the repo root if you want to start everything:
pnpm dev
```

3. Build (compiles all packages, including Storybook static site):

```sh
pnpm build
```

## Useful scripts

- `pnpm dev` — run packages in development mode (includes Storybook)
- `pnpm build` — compile all packages (turbo parallelization + cache)
- `pnpm lint` — run ESLint across packages
- `pnpm changeset` — create a changeset for versioning/publish
- `pnpm clean` — remove node_modules and dist folders (delegates to package clean scripts)

## Monorepo layout (high level)

- `apps/docs` — documentation site (Storybook)
- `packages/ui` — React component library (compiled via tsup)
- `packages/icons` — IcoMoon font and Icon component
- `packages/reset-css` — base/reset CSS processed with PostCSS
- `packages/tokens` — design tokens (Style Dictionary)
- `packages/typescript-config` — shared tsconfig presets
- `packages/eslint-config` — shared ESLint rules

## Quick notes about the UI library (`packages/ui`)

- Each component usually lives as a file in `ui/src`.
- `tsup` builds `dist/` in ESM/CJS with TypeScript declarations (.d.ts).
- When adding components, update the package `exports` in `package.json` so consumers can import subpath exports.

## Example `tsup` command used internally

```sh
tsup src/*.tsx --format esm,cjs --dts --external react
```

## Storybook

- Storybook uses Vite and automatically loads stories in `stories/`.
- Helpful scripts:
  - `pnpm dev` — starts Storybook with hot-reload (typically at http://localhost:6006)
  - `pnpm build` — builds the static Storybook site
  - `pnpm preview-storybook` — serves the generated static Storybook

## Changelog / Publishing (Changesets)

This repo uses Changesets to manage package versions and changelogs. To publish using the included GitHub Actions, configure these secrets:

- `NPM_TOKEN` — npm auth token for publication
- `GITHUB_TOKEN` — used by Actions for authentication

### Create a changeset locally

```sh
pnpm changeset
```

### Release flow (CI)

When you push changes, the Changesets GitHub Action runs a release pipeline similar to:

```sh
turbo run build --filter=docs^... && changeset publish
```

## Changing the npm scope

This starter uses `@acme` by default in package.json files. To change the scope:

1. Rename package folders as needed under `packages/`.
2. Search & replace `acme` with your desired scope.
3. Remove `publishConfig.access: public` from package.json files if publishing to a private registry.
4. Re-run `pnpm install`.

## Contributing

- Open issues or PRs with fixes or improvements. PRs with a working fix are preferred.
- Keep code style consistent (ESLint + Prettier). Run `pnpm lint` before opening a PR.

## Common issues & quick fixes

- Storybook won't start / port in use: check processes on port 6006 and clear pnpm cache with `pnpm store prune`.
- Type errors after moving files: check shared `paths`/`tsconfig` in `packages/typescript-config`.
- CI publish fails: confirm `NPM_TOKEN` and `GITHUB_TOKEN` are set in repository secrets.

---

## Extras: assets, styles and tokens

### 🖼️ Icons (IcoMoon)

This repo includes `packages/icons` which ships an icon font generated by IcoMoon and a small `Icon` React component.

- The `Icon` component imports `packages/icons/styles.css`, which references font files in `packages/icons/fonts/`.

- Import the component:

```ts
import { Icon } from "@design-system/icons";
// or, during local development:
// import { Icon } from '../../packages/icons/src/icon';
```

- Use the component by passing the icon name (see `packages/icons/src/types.ts` for available names):

```jsx
<Icon name="IcoMoon" size={20} color="#333" />
```

- Relevant files: `packages/icons/fonts/*` and `packages/icons/styles.css`. The component applies `icon-<name>` classes that map to font glyphs.

### 🎛️ Reset styles and PostCSS

The `packages/reset-css` package centralizes reset and base CSS and uses PostCSS for processing.

- Config: `packages/reset-css/postcss.config.js` (uses `postcss-import`, `postcss-nested`, `autoprefixer`, and `cssnano`).
- Base files: `packages/reset-css/src/index.css`, `base.css`.

Recommended usage in Storybook or app global styles:

```css
/* in Storybook preview or your app's global stylesheet */
@import "@design-system/reset-css/src/index.css";
```

Note: Ensure your bundler (Vite/tsup) processes PostCSS, or run a build step that outputs the final CSS.

### 💅 styled-components

`packages/ui` uses `styled-components` (CSS-in-JS) for component styles. You can find examples in:

- `packages/ui/src/atoms/buttons/styles.ts`
- `packages/ui/src/molecules/card/styles.ts`

Simple example:

```tsx
import { styled } from "styled-components";

const Button = styled.button<{ variant?: "primary" | "ghost" }>`
  padding: 8px 12px;
  border-radius: 6px;
  background: ${(props) =>
    props.variant === "primary" ? "#0366d6" : "transparent"};
  color: white;
`;

export default Button;
```

Notes:

- The project includes `styled-components@^6.x`. For SSR or theming, wrap components with `ThemeProvider` as needed.

### 🎨 Style Dictionary (design tokens)

`packages/tokens` uses Style Dictionary to output design tokens (colors, spacing, typography) in multiple formats.

Useful scripts (in `packages/tokens/package.json`):

- `pnpm --filter=@design-system/tokens build` — build tokens
- `pnpm --filter=@design-system/tokens watch` — watch mode
- `pnpm --filter=@design-system/tokens clean` — remove generated output

Recommendations:

- Edit source tokens in `packages/tokens/src/primitives`.
- Run `pnpm --filter=@design-system/tokens build` to generate consumable files (CSS, JS, etc).
- Import generated tokens into `packages/ui` and Storybook to keep design consistent.
