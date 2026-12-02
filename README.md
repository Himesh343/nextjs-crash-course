<div align="center">

# MyContacts

**A modern contacts directory built with Next.js App Router, React 19, and CSS Modules.**

![Next.js](https://img.shields.io/badge/Next.js-16.4.5-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19.3.0-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![CSS Modules](https://img.shields.io/badge/CSS_Modules-Scoped_Styles-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![ESLint](https://img.shields.io/badge/ESLint-9-4B32C3?style=for-the-badge&logo=eslint&logoColor=white)

</div>

---

## Overview

**MyContacts** is a Next.js App Router project designed to explore nested layouts, dynamic routes, server-side data fetching, streaming with `<Suspense>`, and query-parameter filtering. It provides a clean two-column contacts interface with a persistent sidebar, individual profile views, and a dedicated birthdays directory.

---

## Features

- **App Router & Nested Layouts** — Shared top navigation (`MyContacts`, `Contacts`, `About`) and a persistent contacts sidebar across `/contacts` sub-routes.
- **Streaming & Skeleton Loading** — Streams the sidebar contact list using React 19's `use()` hook wrapped in `<Suspense>` with a custom `ContactsListSkeleton` fallback.
- **Dynamic Contact Profiles** — View full contact details (`/contacts/[id]`) including avatar, phone, email, address, date of birth, and notes.
- **Birthday Directory with Filtering** — Browse contact birthdays at `/contacts/birthdays` with URL-driven filtering for **All** and **Only Favorite** (`?favorite=true`), complete with a route-level `loading.js` boundary.
- **Scoped Styling** — Component-level CSS Modules paired with global theme styles.
- **Mock Data Fallback Reference** — Includes sample contact records in [`mock/contacts.js`](mock/contacts.js) for local reference when testing without a live API.

---

## Tech Stack

| Category | Technology |
| --- | --- |
| Framework | Next.js `16.4.5` (App Router) |
| UI Library | React `19.3.0` |
| Styling | CSS Modules & Global CSS |
| Linting | ESLint `^9` (`eslint-config-next`) |
| Dev Tooling | `code-inspector-plugin` |

---

## Routes

| Route | Description |
| --- | --- |
| `/` | Redirects automatically to `/contacts` |
| `/contacts` | Contacts workspace with sidebar list and welcome panel |
| `/contacts/[id]` | Detailed profile view for a selected contact |
| `/contacts/birthdays` | Birthdays grid with **All** and **Only Favorite** (`?favorite=true`) filters |
| `/about` | Overview of the application and how it works |

---

## Project Structure

```text
nextjs-crash-course/
├── app/
│   ├── about/
│   │   ├── page.js
│   │   └── page.module.css
│   ├── components/
│   │   ├── contacts-list.module.css
│   │   ├── contatcs-list.js
│   │   ├── menu-link.js
│   │   ├── menu-link.module.css
│   │   ├── menu.js
│   │   └── menu.module.css
│   ├── contacts/
│   │   ├── [id]/
│   │   │   ├── page.js
│   │   │   └── page.module.css
│   │   ├── birthdays/
│   │   │   ├── loading.js
│   │   │   ├── page.js
│   │   │   └── page.module.css
│   │   ├── layout.js
│   │   ├── layout.module.css
│   │   ├── page.js
│   │   └── page.module.css
│   ├── globals.css
│   ├── layout.js
│   ├── layout.module.css
│   └── page.js
├── mock/
│   └── contacts.js
├── .env.example
├── eslint.config.mjs
├── next.config.mjs
└── package.json
```

---

## Getting Started

### Prerequisites

- **Node.js** (v18.18+ or v20+ recommended)
- **npm** (or yarn / pnpm / bun)
- A contacts API endpoint exposing `/contacts` and `/contacts/:id`

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Himesh343/nextjs-crash-course.git
   cd nextjs-crash-course
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**

   Create a `.env.local` file in the project root based on [`.env.example`](.env.example):
   ```env
   NEXT_PUBLIC_API_BASE_URL=your-api-base-url
   ```
   > **Note:** The app fetches contacts from `${NEXT_PUBLIC_API_BASE_URL}/contacts`. If you want to test offline without an API server, refer to the sample dataset in [`mock/contacts.js`](mock/contacts.js).

4. **Start the development server**
   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the Next.js development server |
| `npm run build` | Builds the application for production |
| `npm run start` | Runs the built production server |
| `npm run lint` | Runs ESLint across the project |
