const express = require('express');
const path = require('path');

const app = express();
app.use(express.static(path.join(__dirname, 'public')));

const sampleData = {
  status: 'ok',
  totalResults: 3,
  articles: [
    {
      source: { name: 'Demo News' },
      author: 'Demo Reporter',
      title: 'Local Startup Raises Funding',
      description: 'A local startup raised seed funding to expand its team.',
      url: 'https://example.com/demo/1',
      urlToImage: '',
      publishedAt: new Date().toISOString()
    },
    {
      source: { name: 'Demo News' },
      author: 'Tech Desk',
      title: 'New JavaScript Framework Gains Traction',
      description: 'Developers are trying a new lightweight JS framework.',
      url: 'https://example.com/demo/2',
      urlToImage: '',
      publishedAt: new Date().toISOString()
    },
    {
      source: { name: 'Demo News' },
      author: 'World',
      title: 'Global Market Updates',
      description: 'Markets showed mixed signals today amid economic reports.',
      url: 'https://example.com/demo/3',
      urlToImage: '',
      publishedAt: new Date().toISOString()
    }
  ]
};

app.get('/api/news', (req, res) => {
  const { q } = req.query;
  let articles = sampleData.articles;
  if (q) {
    const words = q.trim().toLowerCase().split(/\s+/).filter(Boolean);
    articles = articles.filter(a => {
      const hay = ((a.title || '') + ' ' + (a.description || '') + ' ' + (a.content || '')).toLowerCase();
      return words.every(w => new RegExp('\\b' + w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\b', 'i').test(hay));
    });
  }
  res.json({ status: 'ok', totalResults: articles.length, articles });
});

let clients = [];
app.get('/sse', (req, res) => {
  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache');
  res.setHeader('Connection', 'keep-alive');
  res.flushHeaders && res.flushHeaders();
  const id = Date.now();
  clients.push({ id, res });
  req.on('close', () => { clients = clients.filter(c => c.id !== id); });
});

function broadcast(){
  // update timestamps to simulate new content
  const payload = JSON.stringify({ status: 'ok', totalResults: sampleData.articles.length, articles: sampleData.articles.map(a => ({ ...a, publishedAt: new Date().toISOString() })) });
  clients.forEach(c => c.res.write(`data: ${payload}\n\n`));
}

setInterval(broadcast, 15000);

const PORT = 3001;
app.listen(PORT, () => console.log(`Demo news app running at http://localhost:${PORT}`));
