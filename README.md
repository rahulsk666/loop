# Loop

Frontend for **Loop**, a simple CRM built in the open. The API lives in [loop-be](https://github.com/rahulsk666/loop-be) (Spring Boot, PostgreSQL, contacts REST API).

This repository ships a marketing landing page (v1). A fuller CRM UI may grow here later.

## Local development

```bash
cd web
npm install
npm run dev
```

Open the URL Vite prints (usually http://localhost:5173).

## Build

```bash
cd web
npm run build
```

Static output is in `web/dist`.

## Deploy (Vercel)

1. Import [rahulsk666/loop](https://github.com/rahulsk666/loop) in Vercel.
2. Set **Root Directory** to `web`.
3. Build command: `npm run build` (default for Vite).
4. Output directory: `dist`.

## License

MIT — see [LICENSE](LICENSE).