# Chat — Continuação: Refactor Tokens (2026-06-15)

Resumo rápido:

- Branches criadas / push:
  - fix/tokens-design-system-preview — https://github.com/Glendson/beautyflow/pull/new/fix/tokens-design-system-preview
  - fix/tokens-auth-preview — https://github.com/Glendson/beautyflow/pull/new/fix/tokens-auth-preview
  - fix/tokens-grouped — https://github.com/Glendson/beautyflow/pull/new/fix/tokens-grouped

Alterações principais aplicadas até agora:
- src/app/design-system-preview.tsx — reescrito para usar CSS vars
- src/app/auth-preview.tsx — bordas substituídas por `var(--color-border)`
- Agrupamento aplicado em: `src/app/homepage-preview.tsx`, `src/components/landing/Header.tsx`, `src/(dashboard)/employees/EmployeeList.tsx`, `src/app/globals.css`, `src/components/ui/design-tokens.ts`, `tailwind.config.js`

Pendências imediatas:
- Substituir ~109 hex restantes em `src/app` (refactor incremental por lotes)
- Rodar testes locais (vitest / playwright)
- Validar migrations com Supabase CLI (`supabase db push --dry-run`) — requer autenticação

Próximos passos (escolha uma opção e responda aqui):
- `substituir` — prosseguir com substituições restantes em lotes (landing/auth/dashboard)
- `testar` — rodar a suíte local e reportar falhas
- `migrations` — validar migrations (faço os comandos se você autorizar a autenticação)
- `branches por área` — criar branches separadas por área (landing, auth, dashboard, design)

Observações:
- Já criei PRs sugeridos pelas branches; abra os links acima para revisar visualmente.
- Se preferir, eu posso abrir PRs automáticos com descrições e anexar screenshots (requer build local/testes para screenshots).

Como continuar: responda com a opção desejada (ex.: `substituir`) ou diga o que prefere que eu faça a seguir.
