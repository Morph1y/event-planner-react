# Вихід — Event Planner

Каталог подій Гельсінкі з пошуком, фільтрами, обраним і власними подіями. Дані подій та локацій — Helsinki Linked Events API.

[Відкрити сайт](https://morph1y.github.io/event-planner-react/)

## Запуск

Node.js 24.

```sh
npm ci
npm run dev
```

Перевірка коду — `npm run lint`, збірка — `npm run build`, перегляд збірки — `npm run preview`.

## Архітектура

React, TypeScript, React Router і Tailwind CSS. Структура type-first: сторінки, компоненти, репозиторії, запити, схеми та сховища розділені за відповідальністю. Repository ізолює HTTP-запити, перевірку й перетворення API-даних від інтерфейсу.

TanStack Query зберігає server state подій і локацій. Zustand відповідає за ID обраного, власні події, діалоги, повідомлення й тему. Обране, власні події та тема зберігаються в localStorage; форми перевіряються React Hook Form і Zod. Власні події не надсилаються в зовнішнє API.
