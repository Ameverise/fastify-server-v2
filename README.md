# Fastify + Pug + fastify-static

Простое демо-приложение на **Fastify**, демонстрирующее:

- Раздачу статических файлов через `@fastify/static`
- Рендеринг шаблонов с помощью `@fastify/view` + **Pug**
- CRUD-операцию создания пользователей (в памяти)
- Чистую структуру без инлайн-HTML

## Функциональность

- **GET /** — главная страница
- **GET /users** — отображение списка всех пользователей
- **GET /users/create** — форма для создания нового пользователя
- **POST /users** — обработка формы и добавление пользователя в массив

Данные пользователей хранятся в памяти (при перезапуске сервера, сбрасываются).
- **Запуск** - npm run dev
- **Открыть** [localhost:3000/users](http://localhost:3000/users)
## Технологии

- [Fastify](https://fastify.dev/) — быстрый веб-фреймворк
- [Pug](https://pugjs.org/) — шаблонизатор
- [@fastify/static](https://github.com/fastify/fastify-static) — раздача статики
- [@fastify/view](https://github.com/fastify/point-of-view) — рендеринг шаблонов
