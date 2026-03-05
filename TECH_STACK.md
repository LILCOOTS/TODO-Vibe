# 🛠️ Technology Stack — TODO Vibe

## Core Framework

| Technology | Version | Rationale |
|-----------|---------|-----------|
| **Next.js** | 15 (App Router) | React meta-framework with file-based routing, server components, and optimised builds. The App Router gives us modern React patterns out of the box. |
| **React** | 19 | Bundled with Next.js 15. Provides hooks-based state management for our task list. |
| **TypeScript** | 5.x | Type safety across the entire codebase; catches bugs at compile time and provides better DX with auto-complete. |

---

## Styling

| Technology | Rationale |
|-----------|-----------|
| **Tailwind CSS** | v4 (bundled with Next.js 15 setup). Utility-first CSS for rapid styling. Custom utilities and `@apply` for Glassmorphism tokens (blur, transparency, borders). |
| **Custom CSS Variables** | Define a Glassmorphism design-token layer (glass colour, blur radius, border opacity) that Tailwind utilities reference. |

---

## Animation

| Technology | Rationale |
|-----------|-----------|
| **Framer Motion** | Declarative animation library for React. Provides `AnimatePresence` for mount/unmount transitions (task add/delete) and spring-based physics for natural motion. |

---

## Icons

| Technology | Rationale |
|-----------|-----------|
| **Lucide React** | Lightweight, tree-shakeable icon set with a clean line style that complements Glassmorphism aesthetics. |

---

## Typography

| Technology | Rationale |
|-----------|-----------|
| **Google Fonts — Inter** | Modern, highly legible sans-serif. Loaded via `next/font/google` for zero layout shift and self-hosted performance. |

---

## Data Persistence

| Technology | Rationale |
|-----------|-----------|
| **Browser LocalStorage** | No backend required. Tasks are serialised as JSON and stored under a single key (`todo-vibe-tasks`). A custom React hook (`useLocalStorage`) abstracts read/write and hydration. |

---

## Development Tooling

| Tool | Purpose |
|------|---------|
| **ESLint** | Linting (ships with `create-next-app`) |
| **npm** | Package manager |

---

## Architecture Diagram

```
┌─────────────────────────────────────────────────┐
│                  Browser                        │
│                                                 │
│  ┌───────────────────────────────────────────┐  │
│  │          Next.js App (App Router)         │  │
│  │                                           │  │
│  │  ┌─────────┐  ┌──────────┐  ┌─────────┐  │  │
│  │  │  Input   │  │ Task List│  │ Empty   │  │  │
│  │  │Component │  │Component │  │ State   │  │  │
│  │  └────┬─────┘  └────┬─────┘  └─────────┘  │  │
│  │       │              │                     │  │
│  │       ▼              ▼                     │  │
│  │  ┌──────────────────────────────────────┐  │  │
│  │  │   useTaskManager (Custom Hook)       │  │  │
│  │  │   - addTask()                        │  │  │
│  │  │   - toggleComplete()                 │  │  │
│  │  │   - deleteTask()                     │  │  │
│  │  └────────────────┬─────────────────────┘  │  │
│  │                   │                        │  │
│  │                   ▼                        │  │
│  │  ┌──────────────────────────────────────┐  │  │
│  │  │   useLocalStorage (Custom Hook)      │  │  │
│  │  │   - read / write JSON                │  │  │
│  │  │   - SSR-safe (checks window)         │  │  │
│  │  └────────────────┬─────────────────────┘  │  │
│  │                   │                        │  │
│  └───────────────────┼───────────────────────┘  │
│                      ▼                          │
│             ┌─────────────────┐                 │
│             │  LocalStorage   │                 │
│             │  (Browser API)  │                 │
│             └─────────────────┘                 │
└─────────────────────────────────────────────────┘
```

---

## Key Architectural Decisions

1. **Client-side only rendering for the task list** — The task list component will be a Client Component (`"use client"`) since it depends on LocalStorage, a browser-only API.
2. **Custom hooks for separation of concerns** — `useLocalStorage` handles raw persistence; `useTaskManager` handles business logic (add, toggle, delete, sort).
3. **No global state library** — The app is small enough that React's built-in `useState` + custom hooks are sufficient. No Redux, Zustand, or Context needed.
4. **Framer Motion `AnimatePresence`** — Wraps the task list to animate items entering and leaving the DOM naturally.
