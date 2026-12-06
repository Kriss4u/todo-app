# To-Do App

Список справ із CRUD API на чистому Node.js — без `npm install`, без залежностей.

## Запуск

Потрібен Node.js 18 або новіший (https://nodejs.org).

```
npm run dev
```

Сервер запускається з `--watch`: після збереження `server.js` чи файлів у `src/` він перезапускається сам. Зміни в `public/` видно після оновлення сторінки (F5 у браузері).

Інші способи:

- У VS Code відкрий **`todo-app.code-workspace`** і натисни **F5** (або Ctrl+Shift+B) — це той самий `npm run dev`.
- Подвійний клік по **`start.bat`**.
- `npm start` — звичайний запуск без перезапуску при змінах.

Сайт: http://localhost:3000 · API: http://localhost:3000/api/todos

### Якщо `npm` пише «выполнение сценариев отключено»

Це обмеження PowerShell, Node.js тут ні до чого. Один раз виконай у терміналі (права адміністратора не потрібні):

```
Set-ExecutionPolicy -Scope CurrentUser RemoteSigned
```

Або відкрий проєкт через `todo-app.code-workspace`: у ньому термінал VS Code — це Command Prompt, де такої проблеми немає.

## Структура

```
todo-app/
├── server.js          точка входу, HTTP-сервер
├── src/
│   ├── todos.js       CRUD-маршрути /api/todos
│   ├── db.js          читання й запис data/todos.json
│   └── static.js      віддає файли з public/
├── public/
│   ├── index.html     сторінка
│   ├── style.css      дизайн (кольори — у :root)
│   └── script.js      логіка сайту, запити до API
├── data/
│   └── todos.json     справи
└── package.json
```

## API

| Дія | Запит | Відповідь |
|---|---|---|
| Усі справи | `GET /api/todos` | `200` масив |
| Одна справа | `GET /api/todos/:id` | `200` / `404` |
| Створити | `POST /api/todos` `{ "t": "текст" }` | `201` справа |
| Змінити | `PUT /api/todos/:id` `{ "t": "...", "d": true }` | `200` справа |
| Видалити | `DELETE /api/todos/:id` | `204` |
| Видалити виконані | `DELETE /api/todos?done=1` | `200 { removed }` |

Поки сервер працює, `data/todos.json` вручну не редагуй: зупини сервер (Ctrl+C), зміни файл, запусти знову.
