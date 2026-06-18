# News Application

A minimal, runnable news aggregation demo built with Node.js (Express) and vanilla JavaScript.

Features
- Responsive frontend with search and category filtering
- Server-side proxy to NewsAPI.org (`/api/news`)
- Simple Server-Sent Events (`/sse`) for near-real-time updates

Quick start

1. Install dependencies

```bash
npm install
```

2. Create a `.env` in the project root and set your NewsAPI key

```text
NEWS_API_KEY=your_newsapi_org_key_here
POLL_INTERVAL=30
```

This app requires a valid `NEWS_API_KEY` from https://newsapi.org to fetch real news. Without a key the server will log an error and API requests will return an error.

3. Start the app

```bash
npm start
```

Open http://localhost:3000 in your browser.

Notes
- To use real news, sign up at https://newsapi.org and set `NEWS_API_KEY`.
- SSE polling interval can be adjusted with `POLL_INTERVAL` (seconds) in `.env`.

Files
- [server.js](server.js) — Express server + SSE
- [public/index.html](public/index.html) — frontend
- [public/main.js](public/main.js) — client logic
- [public/styles.css](public/styles.css) — styles

