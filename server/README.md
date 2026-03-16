# Trello API

REST API для Trello-клона на NestJS + PostgreSQL.

## Стек

- **NestJS** — фреймворк
- **TypeORM** + **PostgreSQL** — база данных
- **JWT** — аутентификация
- **Swagger** — документация API
- **Docker** — контейнеризация

---

## Запуск через Docker (рекомендуется)

### 1. Создайте файл `.env`

```bash
cp .env.example .env
```

Заполните секреты в `.env`:

```env
PORT=5000
DB_HOST=postgres
DB_PORT=5432
DB_USERNAME=trello
DB_PASSWORD=trello_secret
DB_DATABASE=trello_db
JWT_SECRET=замените-на-случайную-строку
GOOGLE_CLIENT_ID=ваш-google-client-id   # опционально
```

### 2. Production

```bash
docker compose up --build
```

### 2. Dev режим (с hot-reload)

Изменения в `src/` применяются мгновенно без пересборки образа.

```bash
docker compose -f docker-compose.dev.yml up --build
```

API: `http://localhost:3001/api/v1`
Swagger: `http://localhost:3001/api/docs`

### Остановка

```bash
docker compose down           # production
docker compose -f docker-compose.dev.yml down   # dev
```

Остановка с удалением данных БД:

```bash
docker compose down -v
```

---

## Локальный запуск (без Docker)

### Требования

- Node.js >= 20
- PostgreSQL >= 14

### 1. Установите зависимости

```bash
npm install
```

### 2. Создайте `.env`

```bash
cp .env.example .env
```

Укажите параметры подключения к локальной БД (измените `DB_HOST=localhost`).

### 3. Запуск в режиме разработки

```bash
npm run start:dev
```

### 4. Production-сборка

```bash
npm run build
npm run start
```

---

## API

| Метод  | Путь                          | Описание                                  | Auth |
|--------|-------------------------------|-------------------------------------------|------|
| POST   | /api/v1/auth/sign-up          | Регистрация                               | —    |
| POST   | /api/v1/auth/sign-in          | Вход                                      | —    |
| POST   | /api/v1/auth/google-auth      | Вход через Google OAuth2                  | —    |
| GET    | /api/v1/boards?author_id=1    | Получить доски пользователя               | JWT  |
| POST   | /api/v1/boards                | Создать доску                             | JWT  |
| GET    | /api/v1/boards/:id            | Получить доску с карточками               | JWT  |
| PATCH  | /api/v1/boards/:id/title      | Изменить название доски                   | JWT  |
| PATCH  | /api/v1/boards/:id/share-link | Установить / удалить публичную ссылку     | JWT  |
| DELETE | /api/v1/boards/:id            | Удалить доску                             | JWT  |
| GET    | /api/v1/boards/shared/:hash   | Открыть доску по публичной ссылке         | —    |
| POST   | /api/v1/cards                 | Создать карточку                          | JWT  |
| GET    | /api/v1/cards/:id             | Получить карточку                         | JWT  |
| PATCH  | /api/v1/cards/:id             | Обновить карточку                         | JWT  |
| DELETE | /api/v1/cards/:id             | Удалить карточку                          | JWT  |

Полная интерактивная документация: **`http://localhost:3001/api/docs`**
