# TaskFlow

Minimal task manager built with Vue 3 and TypeScript.

TaskFlow is a clean portfolio project focused on frontend architecture, state management and user experience.

## Live Demo

https://tam0kuno.github.io/taskflow/

## Features

- Create, edit and delete tasks
- Kanban board with four statuses
- Drag and drop between columns
- Priority labels
- Deadlines with overdue/today/upcoming states
- Search by title and description
- Filter by status and priority
- Dashboard statistics
- Local data persistence with localStorage
- Demo data reset
- Responsive dark UI

## Tech Stack

- Vue 3
- TypeScript
- Vite
- Pinia
- Vue Router
- CSS
- localStorage

## Installation

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Project Structure

```text
src
├─ app
│  ├─ App.vue
│  └─ router.ts
├─ components
│  ├─ AppHeader.vue
│  ├─ TaskBoard.vue
│  ├─ TaskCard.vue
│  ├─ TaskColumn.vue
│  ├─ TaskFilters.vue
│  └─ TaskModal.vue
├─ pages
│  ├─ DashboardPage.vue
│  └─ SettingsPage.vue
├─ stores
│  └─ tasks.store.ts
├─ styles
│  └─ main.css
├─ types
│  └─ task.ts
├─ utils
│  ├─ date.ts
│  └─ storage.ts
└─ main.ts
```

## Future Improvements

- Authentication
- Backend API
- User accounts
- Team workspaces
- Task comments
- Tags and labels
