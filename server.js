// Точка входу: node server.js  ->  http://localhost:3000
const http = require('node:http');
const { handleApi } = require('./src/todos');
const { serveStatic } = require('./src/static');
const { DB_FILE } = require('./src/db');

const PORT = Number(process.env.PORT) || 3000;

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  try {
    if (url.pathname === '/api/todos' || url.pathname.startsWith('/api/todos/')) {
      await handleApi(req, res, url);
    } else if (url.pathname.startsWith('/api/')) {
      res.writeHead(404, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify({ error: 'Не знайдено' }));
    } else {
      serveStatic(req, res, url);
    }
  } catch (err) {
    const code = err.status || 500;
    if (code === 500) console.error(err);
    res.writeHead(code, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify({ error: code === 500 ? 'Помилка сервера' : err.message }));
  }
});

server.on('error', err => {
  if (err.code === 'EADDRINUSE') {
    console.error(`\nПорт ${PORT} уже зайнятий. Закрий інший запущений сервер (Ctrl+C у його терміналі) і спробуй ще раз.\n`);
  } else {
    console.error(err);
  }
  process.exit(1);
});

server.listen(PORT, () => {
  console.log(`\n  Сайт працює:  http://localhost:${PORT}`);
  console.log(`  API:          http://localhost:${PORT}/api/todos`);
  console.log(`  Дані:         ${DB_FILE}`);
  console.log('  Зупинити:     Ctrl+C\n');
});
