// Просте сховище у JSON-файлі data/todos.json
const fs = require('node:fs');
const path = require('node:path');

const DB_FILE = path.join(__dirname, '..', 'data', 'todos.json');

const SAMPLE = [
  { t: 'Купити молоко і хліб', d: true },
  { t: 'Подзвонити мамі', d: false },
  { t: 'Дочитати розділ книжки', d: false },
  { t: 'Пробіжка 5 км', d: true },
  { t: 'Підготувати презентацію на понеділок', d: false }
];

let todos = load();

function load() {
  try {
    const data = JSON.parse(fs.readFileSync(DB_FILE, 'utf8'));
    if (Array.isArray(data)) return data;
  } catch (e) {
    if (e.code !== 'ENOENT') console.warn('Не вдалося прочитати todos.json, створюю новий:', e.message);
  }
  const now = Date.now();
  const seeded = SAMPLE.map((x, i) => ({ id: String(now + i), ...x, createdAt: new Date(now + i).toISOString() }));
  write(seeded);
  return seeded;
}

// Запис через тимчасовий файл, щоб todos.json не зіпсувався при збої
function write(data) {
  fs.mkdirSync(path.dirname(DB_FILE), { recursive: true });
  const tmp = DB_FILE + '.tmp';
  fs.writeFileSync(tmp, JSON.stringify(data, null, 2), 'utf8');
  fs.renameSync(tmp, DB_FILE);
}

module.exports = {
  DB_FILE,
  all: () => todos,
  set(list) { todos = list; write(todos); },
  save() { write(todos); }
};
