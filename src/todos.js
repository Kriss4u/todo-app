// CRUD API для /api/todos
//   GET    /api/todos           — усі справи            (Read)
//   GET    /api/todos/:id       — одна справа           (Read)
//   POST   /api/todos           — створити { t, d? }    (Create)
//   PUT    /api/todos/:id       — змінити  { t?, d? }   (Update)
//   DELETE /api/todos/:id       — видалити              (Delete)
//   DELETE /api/todos?done=1    — видалити всі виконані
//   PUT    /api/todos           — замінити весь список (для «Повернути»)
const db = require('./db');

const MAX_LEN = 140;

class HttpError extends Error {
  constructor(status, message) { super(message); this.status = status; }
}

const newId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

function validate(body, partial) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) throw new HttpError(400, 'Очікується обʼєкт JSON');
  const out = {};
  if ('t' in body || !partial) {
    if (typeof body.t !== 'string' || !body.t.trim()) throw new HttpError(400, 'Поле t (текст справи) обовʼязкове');
    out.t = body.t.trim().slice(0, MAX_LEN);
  }
  if ('d' in body) {
    if (typeof body.d !== 'boolean') throw new HttpError(400, 'Поле d має бути true або false');
    out.d = body.d;
  } else if (!partial) {
    out.d = false;
  }
  return out;
}

function readJson(req) {
  return new Promise((resolve, reject) => {
    let raw = '';
    req.setEncoding('utf8');
    req.on('data', chunk => {
      raw += chunk;
      if (raw.length > 1e6) { reject(new HttpError(413, 'Запит завеликий')); req.destroy(); }
    });
    req.on('end', () => {
      if (!raw) return resolve({});
      try { resolve(JSON.parse(raw)); } catch { reject(new HttpError(400, 'Некоректний JSON')); }
    });
    req.on('error', reject);
  });
}

function send(res, status, data) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
  res.end(data === undefined ? '' : JSON.stringify(data));
}

function findOr404(id) {
  const it = db.all().find(x => x.id === id);
  if (!it) throw new HttpError(404, 'Справу не знайдено');
  return it;
}

async function handleApi(req, res, url) {
  const rest = url.pathname.slice('/api/todos'.length).replace(/^\/|\/$/g, '');
  if (rest.includes('/')) throw new HttpError(404, 'Не знайдено');
  const id = rest ? decodeURIComponent(rest) : null;

  switch (`${req.method} ${id ? 'one' : 'all'}`) {
    // ---- READ ----
    case 'GET all':
      return send(res, 200, db.all());
    case 'GET one':
      return send(res, 200, findOr404(id));

    // ---- CREATE ----
    case 'POST all': {
      const body = await readJson(req);
      const data = validate(body, false);
      const wanted = typeof body.id === 'string' ? body.id.slice(0, 40) : '';
      const item = {
        id: wanted && !db.all().some(x => x.id === wanted) ? wanted : newId(),
        ...data,
        createdAt: new Date().toISOString()
      };
      db.all().unshift(item);
      db.save();
      return send(res, 201, item);
    }

    // ---- UPDATE ----
    case 'PUT one':
    case 'PATCH one': {
      const item = findOr404(id);
      Object.assign(item, validate(await readJson(req), true), { updatedAt: new Date().toISOString() });
      db.save();
      return send(res, 200, item);
    }
    case 'PUT all': {
      const body = await readJson(req);
      if (!Array.isArray(body)) throw new HttpError(400, 'Очікується масив справ');
      const list = body.map(x => ({
        id: String(x.id || newId()).slice(0, 40),
        ...validate(x, false),
        createdAt: typeof x.createdAt === 'string' ? x.createdAt : new Date().toISOString()
      }));
      db.set(list);
      return send(res, 200, list);
    }

    // ---- DELETE ----
    case 'DELETE one': {
      findOr404(id);
      db.set(db.all().filter(x => x.id !== id));
      return send(res, 204);
    }
    case 'DELETE all': {
      if (url.searchParams.get('done') !== '1') throw new HttpError(400, 'Щоб видалити виконані, додай ?done=1');
      const before = db.all().length;
      db.set(db.all().filter(x => !x.d));
      return send(res, 200, { removed: before - db.all().length });
    }

    default:
      throw new HttpError(405, 'Метод не підтримується');
  }
}

module.exports = { handleApi };
