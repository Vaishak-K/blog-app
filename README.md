# 📝 Blog App

A modern, full-stack blog application built with **Next.js 14**, **PostgreSQL**, and **Prisma**.

## 🚀 Features

- **Authentication** – Secure login & registration with NextAuth.js
- **RBAC** – Role-based access (USER / ADMIN)
- **Posts CRUD** – Create, read, update, delete posts
- **Comments** – Full commenting system
- **Admin Dashboard**
  - User & Post management
  - Search, filter, and pagination
- **Profile Management** – Edit user profile
- **Optimistic Updates** – Powered by React Query
- **Type Safety** – Built with TypeScript
- **Responsive UI** – Mobile-first design
- **Secure Passwords** – Hashed with bcrypt

## 🛠️ Tech Stack

- **Frontend:** Next.js 14, Tailwind CSS
- **Backend:** Next.js API Routes, Prisma ORM
- **Auth:** NextAuth.js
- **Database:** PostgreSQL
- **Dev Tools:** TypeScript, React Query, ESLint, Prettier

## 📁 Project Structure

- The `app/` folder contains the core structure for pages, API routes, and layout files for the application:

  - **(auth)**: This folder handles authentication-related components such as login and register pages.
  - **(dashboard)**: This folder is responsible for the dashboard and its features, including administration pages and user management.
  - **api/**: The API routes reside here, including authentication, posts, comments, and user-related routes.
  - **blog/**: This section manages the blog-related pages and individual blog posts.
  - **layout.tsx** and **page.tsx** are common layout files and the main entry page for the app.

- The `components/` folder houses reusable components like the `navbar.tsx`.

- The `lib/` folder contains utility functions such as `auth.ts` (authentication logic), `prisma.ts` (database logic using Prisma), and `queries.ts` (custom queries or helper functions).

- The `prisma/` folder includes your database schema definition (`schema.prisma`).

- The `types/` folder defines custom types, including types for Next.js authentication (`next-auth.d.ts`).

- The `hooks/` folder contains custom React hooks like `useInView.ts`.

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!
