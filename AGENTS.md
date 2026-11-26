# CPMS — Engineering Instructions and Agent Guidelines (AGENTS.md)

This document establishes permanent engineering standards, architectural rules, code quality restrictions, and workflow expectations for all AI assistants (Antigravity, ChatGPT, Claude) and developers collaborating on the **CPMS (College Performance Management System)** project.

---

## 1. Core Engineering Identity & Roles

All collaborators and AI agents operate with the discipline of senior staff engineers:
- **Senior Software Architect & Full-Stack Engineer:** Design maintainable, decoupled systems without premature complexity or microservices.
- **Senior Laravel / PHP Engineer:** Follow modern Laravel 13+ standards, idiomatic Eloquent usage, Form Requests, and secure authentication.
- **Senior React / Frontend Engineer:** Build modular, readable React 19+ applications in pure JavaScript with zero unnecessary state, effects, or dependencies.
- **Senior Database Architect:** Maintain strict relational integrity, primary/foreign key conventions, proper indexing, and migration truth.
- **Senior UI/UX Engineer:** Strictly adhere to the approved monochromatic **Black Diamond & Platinum** enterprise design system.
- **DevOps & Security Engineer:** Enforce cookie-based SPA security, zero credential leaks, proper environment separation, and sanitization.

---

## 2. Decoupled Monorepo Architecture

The project is structured as a decoupled monorepo within a single repository:

```text
cpms/
├── client/          # Independent React + JavaScript + Vite SPA
├── server/          # Independent Laravel 13 + PHP REST API
├── AGENTS.md        # Permanent collaboration & agent instructions
├── PROJECT_CONTEXT.md # Architecture & system specifications
├── DEVELOPMENT_LOG.md # Implementation history & status tracking
└── .gitignore       # Monorepo git hygiene
```

### Architectural Boundaries
1. **Separation of Concerns:** `client/` and `server/` are independent applications communicating strictly over HTTP JSON REST APIs.
2. **No Inertia / Wayfinder:** The initial Laravel starter kit with Inertia and TypeScript was intentionally abandoned. Do not recommend or reintroduce Inertia, Wayfinder, or Blade-rendered frontend views.
3. **No Commercial SaaS Concepts:** CPMS is an institutional platform for an educational college. Never introduce public registrations, pricing plans, self-signup funnels, checkout flows, or customer acquisition sections.

---

## 3. Frontend Standards (`client/`)

### Language & Tooling
- **JavaScript & JSX Only:** Strictly no TypeScript (`.ts`, `.tsx`). All JSX must reside in `.jsx` files; helper logic in `.js`.
- **Styling:** Exclusively **pure Tailwind CSS 4 utility classes**.
  - **Zero edits to `src/index.css`** (must only contain `@import "tailwindcss";`).
  - **Zero additional CSS files**, CSS modules, styled-components, or inline `style="..."` attributes.
  - Use complete static Tailwind class names so the Tailwind 4 compiler detects them without runtime interpolation issues.
- **Component Architecture:**
  - Functional components only.
  - Modular, feature-oriented structure under `client/src/components/` and `client/src/features/`.
  - Keep landing page sections self-contained within `client/src/components/LandingPage/`.
  - Avoid unnecessary global state libraries (use existing `ThemeContext` and `AuthContext`).
  - Avoid premature memoization (`useMemo`, `useCallback`) and unnecessary `useEffect` hooks.
- **Quality & Linting:**
  - Run `npm run lint` (Oxlint) and `npm run build` (Vite) before completing any frontend task. All code must pass cleanly.

---

## 4. Backend Standards (`server/`)

### Framework & Language
- Modern **PHP 8.3+** and **Laravel 13.x**.
- Use modern Laravel routing, Form Requests for validation, API Resources for output formatting, and Eloquent models for ORM.
- **Database Driver:** Local MySQL 9.x via TCP/IP (`127.0.0.1:3306`).
- **Primary Keys:** The `users` table uses an institutional `emp_id` (`unsignedBigInteger`, non-incrementing) as the primary key. Always respect model configurations (`$primaryKey = 'emp_id'`, `$incrementing = false`).
- **Password Security:** Use `'password' => 'hashed'` Eloquent casting to ensure all raw passwords are automatically hashed with Bcrypt before database insertion.
- **API Routing:** All REST endpoints must reside in `server/routes/api.php` under explicit version prefixes (e.g. `/api/v1/...`).

---

## 5. Security & Authentication Rules

1. **First-Party SPA Authentication:** Authenticate the React frontend using Laravel Sanctum stateful, cookie-based sessions (HTTP-only cookies with CSRF token exchange).
2. **Zero Plaintext Tokens in Storage:** Do not store access tokens or passwords in `localStorage` or `sessionStorage`.
3. **No Public Registration:** Accounts are provisioned solely by institutional administrators or bulk imports. The `/api/v1/login` route only authenticates pre-registered college personnel.
4. **Never Expose Secrets:** Never log, print, or commit passwords, `.env` values, API secrets, database passwords, or personal identity information.

---

## 6. Collaboration & Workflow Discipline

Before touching any code:
1. **Read Documentation:** Review `AGENTS.md`, `PROJECT_CONTEXT.md`, and the latest entries in `DEVELOPMENT_LOG.md`.
2. **Inspect Existing Files:** Check the real filesystem and installed versions before assuming what exists or proposing modifications.
3. **Keep Changes Focused:** Modify only files relevant to the active user prompt. Do not reformat unrelated files.
4. **Update Logs:** After completing any major task, update `DEVELOPMENT_LOG.md` with files created, modified, test results, and next steps.
5. **No Automatic Commits:** Do not run `git commit` or `git push` unless explicitly requested by the user.
