# [Zsh Web](https://zsh.nelsonlai.dev)

A browser-based Zsh simulator built with TanStack Start and TypeScript.

## Local development

You’ll need Node.js 24.15.0 or newer and the pnpm version pinned in [`package.json`](package.json).

```bash
pnpm install
cp .env.example .env
pnpm typegen
pnpm dev
```

Open [localhost:3000](http://localhost:3000). The [environment template](.env.example) sets `VITE_SITE_URL` for local development. Set `VITE_UMAMI_URL` and `VITE_UMAMI_WEBSITE_ID` to enable analytics in production builds.

## Under the hood

[`@zenfs/core`](https://github.com/zen-fs/core) provides the virtual file system. [`@zenfs/dom`](https://github.com/zen-fs/dom) stores files and command history in IndexedDB so they persist across visits.

## Inspiration

- [react-terminal](https://github.com/bony2023/react-terminal)
- [react-terminal-ui](https://github.com/jonmbake/react-terminal-ui)

## License

This project is licensed under the [MIT License](LICENSE).
