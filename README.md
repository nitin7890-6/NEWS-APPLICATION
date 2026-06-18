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

Open I'll add a demo server that serves the same frontend and provides sample news + SSE, then start it on port 3001 so you can open a live link.

Generating patch (78 lines) in [](file:///c%3A/Users/Nitin/OneDrive/Desktop/NEWS%20APPLICATION/demo-server.js)


```

```


Ran terminal command: node demo-server.js

Completed: *Mark changes verified* (4/5)

Demo server started — open this link:

http://localhost:3001

Want me to stop the demo and free port 3001 when you're done?

Made changes. in your browser.

Notes
- To use real news, sign up at https://newsapi.org and set `NEWS_API_KEY`.
- SSE polling interval can be adjusted with `POLL_INTERVAL` (seconds) in `.env`.

Files
- [server.js](server.js) — Express server + SSE
- [public/index.html](public/index.html) — frontend
- [public/main.js](public/main.js) — client logic
- [public/styles.css](public/styles.css) — styles

