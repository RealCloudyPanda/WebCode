# Contributing

1. Use Node 22 and pnpm 10, then run `pnpm install`.
2. Set `DATABASE_URL_TEST` to an empty PostgreSQL database. Without it the database tests are skipped.
3. Before opening a pull request, run `pnpm typecheck`, `pnpm build` and `pnpm test`.

Changes to collaboration, access or running code should also pass `pnpm e2e`.

Rules shared by the browser and the server, such as limits, path checks and access roles, belong in
`packages/shared` so that both sides agree.
