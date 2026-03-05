# ✅ Task Breakdown — TODO Vibe

> Tasks are ordered by dependency and priority.  
> Each task includes estimated effort and acceptance criteria.

---

## Phase 1 — Project Scaffolding ✅

### Task 1.1: Initialize Next.js Project ✅
- **Effort:** 5 min  
- **Status:** COMPLETE — Next.js 15 with TypeScript + Tailwind + App Router initialized in `todo-vibe-app/`.

### Task 1.2: Install Dependencies ✅
- **Effort:** 2 min  
- **Status:** COMPLETE — `framer-motion` and `lucide-react` installed. Inter font via `next/font/google`.

---

## Phase 2 — Design System & Global Styles ✅

### Task 2.1: Define Glassmorphism Design Tokens ✅
- **Status:** COMPLETE — `globals.css` with CSS custom properties (`--glass-bg`, `--glass-blur`, `--glass-border`, `--glass-shadow`), animated gradient background, and floating orbs.

### Task 2.2: Setup Tailwind Customisation ✅
- **Status:** COMPLETE — `.glass-card`, `.glass-input`, `.glass-button` utility classes defined. Shake animation for invalid input.

---

## Phase 3 — Core Hooks (Logic Layer) ✅

### Task 3.1: Create `useLocalStorage` Hook ✅
- **Status:** COMPLETE — SSR-safe generic hook in `hooks/useLocalStorage.ts`. Hydrates from localStorage on mount.

### Task 3.2: Create `useTaskManager` Hook ✅
- **Status:** COMPLETE — `hooks/useTaskManager.ts` exposes `addTask`, `toggleComplete`, `deleteTask`, `tasks` (sorted). Persists via `useLocalStorage`.

---

## Phase 4 — UI Components ✅

### Task 4.1: Build `TaskInput` Component ✅
- **Status:** COMPLETE — `components/TaskInput.tsx` with glassmorphic input, Enter key + button submit, shake on empty input.

### Task 4.2: Build `TaskItem` Component ✅
- **Status:** COMPLETE — `components/TaskItem.tsx` with Framer Motion layout animations, hover-reveal delete, strikethrough on complete.

### Task 4.3: Build `TaskList` Component ✅
- **Status:** COMPLETE — `components/TaskList.tsx` with `AnimatePresence` and polished empty state.

---

## Phase 5 — Page Assembly ✅

### Task 5.1: Compose the Main Page ✅
- **Status:** COMPLETE — `app/page.tsx` with animated header, gradient progress bar, background orbs.

### Task 5.2: Update Root Layout & Metadata ✅
- **Status:** COMPLETE — `app/layout.tsx` with SEO metadata, Inter font, and base styles.

---

## Phase 6 — Polish & QA

### Task 6.1: Micro-Animation Pass
- **Effort:** 10 min  
- **Status:** In Progress

### Task 6.2: Responsive & Accessibility Audit
- **Effort:** 10 min  

### Task 6.3: Final LocalStorage Verification
- **Effort:** 5 min  

---

## Summary

| Phase | Tasks | Status |
|-------|-------|--------|
| 1 — Scaffolding | 1.1, 1.2 | ✅ Done |
| 2 — Design System | 2.1, 2.2 | ✅ Done |
| 3 — Core Hooks | 3.1, 3.2 | ✅ Done |
| 4 — UI Components | 4.1, 4.2, 4.3 | ✅ Done |
| 5 — Page Assembly | 5.1, 5.2 | ✅ Done |
| 6 — Polish & QA | 6.1, 6.2, 6.3 | 🔄 In Progress |
