# Redux Toolkit Homework (Vite + React)

Демо‑проєкт для завдання з інтеграції Redux Toolkit та асинхронних дій.

## 🚀 Стек
- Vite + React 18
- Redux Toolkit (@reduxjs/toolkit) + react-redux
- `createAsyncThunk` для асинхронних запитів

## 📦 Встановлення та запуск локально
```bash
# 1) Встановіть залежності
npm install

# 2) Запустіть дев-сервер
npm run dev
# Відкрийте адресу з консолі (зазвичай http://localhost:5173)
```

## 🧩 Структура
```
src/
├─ redux/
│  ├─ store.js
│  ├─ slices/
│  │  └─ exampleSlice.js
│  └─ asyncActions/
│     └─ fetchData.js
├─ components/
│  └─ ExampleComponent.jsx
├─ App.jsx
├─ main.jsx
└─ index.css
```

## 🔄 Асинхронні дії
`src/redux/asyncActions/fetchData.js` використовує `createAsyncThunk` для запиту на JSONPlaceholder.
У слайсі `exampleSlice.js` обробляються стани `pending / fulfilled / rejected`.

## 🧪 Перевірка
- Натисніть кнопку **"Завантажити пости"** — побачите зміну статусів та список заголовків.
- Перевірте лічильник (+/−/Скинути).

## 🌐 Деплой
### Vercel
1. Створіть новий репозиторій на GitHub і залийте код.
2. На [Vercel](https://vercel.com) — **New Project** → імпортуйте репозиторій.
3. Framework: **Vite** (авто), Build command: `npm run build`, Output dir: `dist`.
4. Деплой — очікуйте URL демо.

### Netlify
1. Новий сайт з Git → виберіть репозиторій.
2. Build command: `npm run build`, Publish directory: `dist`.
3. Деплой — отримаєте посилання.

## 📝 Критерії виконання
- Ініціалізація через Vite.
- Коректні асинхронні дії (Thunk) з обробкою станів.
- Чистий код і розділення по файлах.
- README з інструкціями + демо‑лінк після деплою.

---

> Поради: використовуйте Redux DevTools, виділяйте асинхронну логіку в `asyncActions/`, для складніших сценаріїв можна підключити Redux‑Saga.
