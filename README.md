# FORUM — учебная платформа

Стек проекта — React 19.2.8, Vite 8.3.0 и React Router DOM 7.18.7. Маршруты объявлены в `src/App.jsx`. Каталог доступен по адресу `/lecturers`.

## Запуск

Выполните из каталога `edu-main` с Node.js 24 и npm.

```sh
npm ci
npm run dev
npm run lint
npm run build
```

Команда `npm run dev` выводит адрес сайта. Готовая сборка появляется в `dist/`.

## Структура

- `src/pages/` — страницы сайта.
- `src/components/` — переиспользуемые компоненты.
- `src/data/mockData.js` — лекторы, программы и партнёры.
- `public/images/` — локальные изображения.
