# Habit Detector

**Build habits. Become unstoppable.**

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB) ![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white) ![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black) ![Supabase](https://img.shields.io/badge/Supabase-181818?style=for-the-badge&logo=supabase) ![CSS](https://img.shields.io/badge/CSS-1558C9?style=for-the-badge&logo=css&logoColor=white)

Habit Detector is a full-stack productivity web application designed to help users build consistent routines, track daily habits, measure focused work and visualize their progress over time.

![Habit Detector home page](docs/screenshots/home.webp)

## Features

- **Habit management:** Create, edit, delete and mark habits as completed.
- **Weekly calendar:** Track habit completion by date.
- **Progress analytics:** Explore weekly activity, monthly trends and completion charts.
- **Weekly goals:** Set targets and monitor progress.
- **Focus timer:** Track time spent on individual habits and review session summaries.
- **Authentication:** Email-based registration and login with Supabase Auth and protected dashboard routes.
- **Data persistence:** Supabase-backed habits and focus session storage.
- **Custom interface:** Dark theme with lime accents and a dedicated productivity dashboard.

## Application preview

### Dashboard
![Dashboard](docs/screenshots/dashboard.webp)

### Focus timer
![Focus timer](docs/screenshots/focus-timer.webp)

### Features
![Features](docs/screenshots/features.webp)

### Pricing concept
![Pricing](docs/screenshots/pricing.webp)

The Free, Pro and Premium plans are a UI prototype. Billing and subscription enforcement are not implemented yet.

### Authentication
![Login](docs/screenshots/login.webp)

## Technology stack

| Layer | Technology |
| --- | --- |
| Frontend | React, JavaScript, CSS |
| Build tooling | Vite |
| Routing | React Router |
| Authentication | Supabase Auth |
| Database | Supabase (PostgreSQL) |
| Version control | Git and GitHub |

## Architecture

```mermaid
flowchart LR
    U[User] --> R[React application]
    R --> D[Protected dashboard]
    R --> A[Supabase Auth]
    D --> S[Supabase client]
    S --> P[(PostgreSQL)]
```

The React frontend manages the interface and application state. Supabase provides authentication and persistent storage for habits and focus sessions.

## Getting started

### Prerequisites

- Node.js and npm (a version compatible with the project's Vite dependency)
- Git
- A Supabase project

### Installation

```bash
git clone https://github.com/Shantanu12599/habit-detector.git
cd habit-detector
npm install
```

Create a `.env` file in the project root:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_PUBLISHABLE_KEY=your_supabase_publishable_key
```

Configure Supabase email authentication and the `habits` and `focus_sessions` tables to match the application's data access code in `src/lib`. Configure row-level security policies so authenticated users can access only their own records. Database setup is required; a complete database migration is not included in this README.

Never put a Supabase service-role or secret key in frontend environment variables. Keep `.env` out of version control.

Start the development server:

```bash
npm run dev
```

Open the local URL printed in the terminal.

To create a production build:

```bash
npm run build
```

## Roadmap

- [ ] Deploy a public live demo
- [ ] Verify focus timer synchronization across devices
- [ ] Improve mobile usability and accessibility
- [ ] Add automated tests and database setup documentation
- [ ] Implement subscription billing and plan-based access

## Author

Developed by [Shantanu Rai](https://github.com/Shantanu12599).

*Small steps. Big changes.*
