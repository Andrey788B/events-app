Учебное fullstack-приложение для создания и участия в событиях.

Реализовано:
-регистрация и логин пользователей (NextAuth + Credentials)
-создание событий
-участие / выход из событий
-редактирование и удаление только своих событий
-защита роутов
-Prisma + SQLite
-tRPC API
-Next.js + Tailwind

Стек технологий:
-Next.js
-TypeScript
-tRPC
-Prisma
-SQLite
-NextAuth
-bcryptjs
-Tailwind CSS

Инициализация базы данных:
npx prisma migrate dev --name init
npx prisma generate

Для просмотра базы:
npx prisma studio

регистрация: /auth/register
вход: /auth/signin


Переменные окружения:
NEXTAUTH_SECRET=supersecretkey
NEXTAUTH_URL=http://localhost:3000