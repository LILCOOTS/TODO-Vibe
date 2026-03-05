# 📋 Product Requirements Document — TODO Vibe

## 1. Overview

**Product Name:** TODO Vibe  
**Version:** 1.0  
**Date:** 2026-03-06  
**Author:** Lead Architect (AI-Assisted)

TODO Vibe is a single-page To-Do application that lets users add, complete, and delete tasks. It stores all data in the browser's **LocalStorage** so nothing is lost on refresh. The entire experience is wrapped in a **Glassmorphism** visual language — frosted-glass cards, soft gradients, subtle blur effects, and smooth micro-animations — to deliver a premium, modern feel.

---

## 2. Goals & Success Criteria

| # | Goal | Success Metric |
|---|------|---------------|
| G1 | Users can manage tasks without a backend | All CRUD operations persist via LocalStorage |
| G2 | Visually stunning first impression | Glassmorphism aesthetic applied consistently across every surface |
| G3 | Instant feedback on every interaction | Micro-animations on add, complete, and delete (< 300 ms) |
| G4 | Zero data loss on refresh | Tasks survive page reload, tab close, and browser restart |

---

## 3. User Stories

| ID | As a… | I want to… | So that… |
|----|-------|-----------|---------|
| US-1 | User | Add a new task by typing and pressing Enter or clicking a button | I can quickly capture things I need to do |
| US-2 | User | See all my tasks in a scrollable list | I have a clear overview of my to-do items |
| US-3 | User | Mark a task as complete | I can track my progress visually |
| US-4 | User | Delete a task | I can remove items I no longer need |
| US-5 | User | Have my tasks persist after closing the browser | I don't lose my data |
| US-6 | User | Experience smooth animations and a glassmorphic UI | The app feels polished and enjoyable to use |

---

## 4. Functional Requirements

### 4.1 Add Task
- A text input field with placeholder text ("What needs to be done?").
- Submission via **Enter key** or a dedicated **Add button**.
- Empty or whitespace-only input is rejected (subtle shake animation).
- Newly added task appears at the **top** of the list with a fade-in animation.

### 4.2 Display Tasks
- All tasks rendered in a vertically scrollable list.
- Each task card shows:
  - Task text (truncated with ellipsis if too long, full text on hover).
  - Completion toggle (checkbox / icon).
  - Delete button (trash icon, visible on hover).
- Empty state: friendly illustration or message ("All clear! Add a task to get started.").

### 4.3 Mark Complete
- Clicking the toggle applies a **strikethrough** + opacity reduction to the task text.
- Completed tasks move to the **bottom** of the list with a smooth transition.
- Action is immediately persisted to LocalStorage.

### 4.4 Delete Task
- Clicking the delete icon removes the task with a **slide-out / fade-out** animation.
- Action is immediately persisted to LocalStorage.

### 4.5 LocalStorage Persistence
- Tasks stored as a JSON array under the key `todo-vibe-tasks`.
- Each task object: `{ id: string, text: string, completed: boolean, createdAt: number }`.
- On app load, tasks are hydrated from LocalStorage.

---

## 5. Non-Functional Requirements

| Category | Requirement |
|----------|------------|
| **Performance** | First Contentful Paint < 1 s on localhost |
| **Responsiveness** | Fully usable on viewports from 360 px to 1920 px+ |
| **Accessibility** | Keyboard-navigable; proper `aria-labels` on interactive elements |
| **Browser Support** | Latest Chrome, Edge, Firefox, Safari |
| **SEO** | Proper `<title>`, meta description, and heading hierarchy |

---

## 6. Design Direction — Glassmorphism

| Element | Treatment |
|---------|-----------|
| **Background** | Animated gradient (e.g., purple → teal → pink, slow rotation) |
| **Task Cards** | `backdrop-filter: blur(16px)`, semi-transparent white/dark background, subtle border (`1px solid rgba(255,255,255,0.18)`) |
| **Input Field** | Same frosted-glass style as cards |
| **Buttons** | Glassmorphic with hover glow / scale effect |
| **Typography** | Modern sans-serif (Inter or similar from Google Fonts) |
| **Icons** | Lucide React or Heroicons — clean, line-style |
| **Animations** | Framer Motion for mount/unmount transitions, hover effects |

---

## 7. Out of Scope (v1)

- User authentication / accounts.
- Backend API / database.
- Drag-and-drop reordering.
- Due dates, priorities, or categories.
- Dark / light mode toggle (ship dark-glassmorphic only for v1).
