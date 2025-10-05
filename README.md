# Turborepo Design System Starter

This is a community-maintained example. If you experience a problem, please submit a pull request with a fix. GitHub Issues will be closed.

This guide explains how to use a React design system starter powered by:

- 🏎 [Turborepo](https://turborepo.com) — High-performance build system for Monorepos

# Design System Template (Turborepo)

Este repositório é um exemplo starter para criar um Design System em um monorepo gerenciado com Turborepo. O objetivo é fornecer uma base com Storybook, compilação com tsup, linting e um fluxo de release com Changesets.

Principais ferramentas usadas

- Turborepo — orquestra tarefas e builds em monorepos
- React + TypeScript — biblioteca e tipagem para componentes
- Tsup (esbuild) — empacotador rápido para bibliotecas
- Storybook (Vite) — ambiente de preview e documentação de componentes
- Changesets + GitHub Actions — versão e publicação automatizadas

Pré-requisitos

- Node.js (LTS recomendado)
- pnpm (workspace-aware) — instalar globalmente: `npm i -g pnpm`

Como começar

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

Comandos úteis

- pnpm dev — executa pacotes em modo desenvolvimento (inclui Storybook)
- pnpm build — compila todos os pacotes (usa turborpo para paralelizar e cache)
- pnpm lint — roda ESLint em todos os pacotes
- pnpm changeset — cria um changeset para versionamento/publish
- pnpm clean — remove node_modules e dist (cada pacote executa seu script clean)

Estrutura principal do monorepo

- apps/docs — site de documentação (Storybook)
- packages/ui — biblioteca de componentes React (compiled via tsup)
- packages/typescript-config — tsconfigs compartilhados
- packages/eslint-config — regras ESLint compartilhadas

Dicas rápidas sobre a lib (`packages/ui`)

- Cada componente costuma ser um arquivo em `ui/src`.
- O `tsup` gera `dist/` com versões ESM/CJS e declarações de tipos (.d.ts).
- Garanta que novas exportações de componente estejam refletidas no `exports` do `package.json` do pacote (usa subpath exports para melhores resoluções).

Exemplo de comando tsup usado internamente

```sh
tsup src/*.tsx --format esm,cjs --dts --external react
```

Storybook

- Storybook está configurado para usar Vite e busca histórias dentro de `stories/`.
- Scripts fornecidos:
  - `pnpm dev` (inicia Storybook com hot-reload, normalmente em http://localhost:6006)
  - `pnpm build` (constrói site estático do Storybook)
  - `pnpm preview-storybook` (serve a versão estática gerada)

Versionamento e publicação (Changesets)

Este repositório usa Changesets para controlar versões e gerar changelogs. Para publicar via GitHub Actions você precisa configurar segredos:

- NPM_TOKEN — token para publicar no npm
- GITHUB_TOKEN — usado pelas Actions para autenticação

Fluxo para gerar changelog e publicar

1. Criar um changeset (local):

```sh
pnpm changeset
```

2. Depois de criar e commitar changesets, ao subir para o repositório o workflow de release (Changesets Action) executará:

```sh
turbo run build --filter=docs^... && changeset publish
```

Alterando o scope (escopo npm)

Por padrão o exemplo usa o escopo `@acme` nos `package.json`. Para alterá-lo:

1. Renomeie as pastas dentro de `packages/` se necessário
2. Faça um search & replace de `acme` pelo seu escopo desejado
3. Remova `publishConfig.access: public` dos `package.json` se for publicar em um registro privado
4. Rode `pnpm install` novamente

Contribuindo

- Abra issues ou PRs com correções. Se encontrar problemas, preferimos PRs com a correção já pronta.
- Mantenha o estilo definido (ESLint + Prettier). Execute `pnpm lint` antes de submeter PRs.

Problemas comuns e soluções rápidas

- Storybook não inicia / portas ocupadas: verifique processos em 6006 e limpe caches do pnpm (pnpm store prune).
- Erros de tipagem após mover arquivos: verifique `paths`/`tsconfig` compartilhado em `packages/typescript-config`.
- Publicação falha na Action: confirme `NPM_TOKEN` e `GITHUB_TOKEN` nos segredos do repositório.

Sugestões e próximos passos

- Adicionar badges no topo do README (build, npm version, storybook link)
- Incluir exemplos de uso (quickstart) do `@acme/ui/button` com snippets de import
- Automatizar checks (pre-push hooks) para lint/format

Licença

Coloque aqui a licença do seu projeto (por exemplo: MIT) ou mantenha conforme a sua política.

---

Se quiser que eu adicione badges, exemplos de import/usage ou traduza termos específicos, diga qual estilo de README prefere (mais curto, mais detalhado com exemplos de código, ou bilíngue) e eu ajusto.
