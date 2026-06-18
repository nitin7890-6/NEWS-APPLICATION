require('dotenv').config();
const express = require('express');
const fetch = require('node-fetch');
const path = require('path');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

const NEWS_API_KEY = process.env.NEWS_API_KEY || '';
if (!NEWS_API_KEY) {
  console.error('ERROR: NEWS_API_KEY is not set. Copy .env.example to .env and set your key from newsapi.org');
}
const POLL_INTERVAL = parseInt(process.env.POLL_INTERVAL || '30', 10) * 1000;

async function fetchFromNewsAPI(q, category) {
  if (!NEWS_API_KEY) {
    throw new Error('NEWS_API_KEY not set');
  }
  const baseParams = new URLSearchParams({
    apiKey: NEWS_API_KEY,
    language: 'en',
    pageSize: '20'
  });
  let url;
  // Use the "everything" endpoint for full-text search queries, top-headlines for category/no-query
  if (q) {
    baseParams.append('q', q);
    baseParams.append('sortBy', 'publishedAt');
    url = `https://newsapi.org/v2/everything?${baseParams.toString()}`;
  } else {
    if (category) baseParams.append('category', category);
    url = `https://newsapi.org/v2/top-headlines?${baseParams.toString()}`;
  }
  try {
    const res = await fetch(url);
    if (!res.ok) {
      const text = await res.text();
      throw new Error(`News API responded ${res.status}: ${text}`);
    }
    const json = await res.json();
    return json;
  } catch (err) {
    console.error('fetchFromNewsAPI error', err.message);
    throw err;
  }
}

app.get('/api/news', async (req, res) => {
  const { q, category } = req.query;
  try {
    const data = await fetchFromNewsAPI(q, category);
    res.json(data);
  } catch (err) {
    res.status(500).json({ status: 'error', message: err.message });
  }
});

// Simple SSE implementation for real-time-ish updates
let sseClients = [];

app.get('/sse', (req, res) => {
  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache');
  res.setHeader('Connection', 'keep-alive');
  res.flushHeaders();

  const clientId = Date.now();
  const client = { id: clientId, res };
  sseClients.push(client);

  req.on('close', () => {
    sseClients = sseClients.filter(c => c.id !== clientId);
  });
});

let lastSent = null;
async function pollAndBroadcast() {
  try {
    const data = await fetchFromNewsAPI();
    const payload = JSON.stringify(data);
    if (payload === lastSent) return; // avoid duplicates
    lastSent = payload;
    sseClients.forEach(c => {
      c.res.write(`data: ${payload}\n\n`);
    });
  } catch (err) {
    console.error('pollAndBroadcast error', err.message);
  }
}

setInterval(pollAndBroadcast, POLL_INTERVAL);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`News app running at http://localhost:${PORT}`));
