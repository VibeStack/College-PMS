# CPMS — Project Context & Architectural Specification (PROJECT_CONTEXT.md)

## 1. Project Overview

**Project Name:** CPMS — College Performance Management System  
**Nature:** Internal institutional performance management and academic appraisal platform for a college.  
**Audience:** College teaching faculty, non-teaching staff, heads of departments (HOD), establishment branch, and principal/leadership.

CPMS digitizes and centralizes:
- Faculty self-appraisal submissions & supporting documentation.
- Teaching activities, instructional workloads, and laboratory sessions.
- Research publications, citations, patents, and sponsored projects.
- Non-teaching staff administrative performance reviews.
- Multi-tier approval workflows (Faculty → HOD → Committee → Establishment → Principal).
- Institutional performance dossiers and accreditation analytics (e.g. NAAC, NIRF).

---

## 2. System Architecture

A decoupled monorepo containing two independent applications:

```text
cpms/
├── client/                     # Frontend SPA (React 19, Vite, Tailwind CSS 4)
│   ├── src/
│   │   ├── components/
│   │   │   └── LandingPage/    # Self-contained landing page sections
│   │   ├── context/            # React Contexts (ThemeContext, AuthContext)
│   │   ├── App.jsx             # React Router routing declarations
│   │   ├── main.jsx            # Application entry point with providers
│   │   └── index.css           # Pure Tailwind 4 entry point (@import "tailwindcss";)
│   ├── package.json
│   └── vite.config.js
│
└── server/                     # Backend API (Laravel 13, PHP 8.5, Eloquent ORM)
    ├── app/
    │   ├── Http/Controllers/
    │   └── Models/User.php     # Custom User model (emp_id primary key)
    ├── database/
    │   └── migrations/         # Database schema migrations
    ├── routes/
    │   └── api.php             # REST API endpoints (/api/v1/...)
    ├── config/
    └── composer.json
```

Communication flow:
```text
Browser Client (React SPA) 
       ↕ [JSON / HTTPS / Cookies]
Laravel Server (REST API on /api/v1/...)
       ↕ [PDO MySQL TCP/IP]
MySQL Database (cpms)
```

---

## 3. Technology Stack & Verified Environment

### Frontend (`client/`)
- **React:** `19.3.1` (Pure JavaScript ES Modules, JSX)
- **Vite:** `8.3.6` with `@vitejs/plugin-react` `6.1.2`
- **Tailwind CSS:** `4.3.5` with `@tailwindcss/vite`
- **Linter:** `oxlint` `1.90.0`
- **Router:** `react-router-dom` `7.x`

### Backend (`server/`)
- **PHP:** `8.5.12`
- **Composer:** `2.11.2`
- **Laravel Framework:** `13.44.1`
- **Database:** MySQL `9.4.0` via Homebrew (`127.0.0.1:3306`, DB: `cpms`)
- **Authentication:** Laravel Sanctum (Stateful cookie-based session SPA authentication planned)

---

## 4. Visual Design System: "Black Diamond & Platinum"

CPMS uses an institutional, monochromatic aesthetic characterized by metallic depth, subtle borders, and architectural precision.

### Color Palette

| Role | Dark Mode (`.dark`) | Light Mode |
|---|---|---|
| Primary Background | `#0C0D0E` | `#F4F4F3` |
| Secondary Background | `#111214` | `#E5E7E8` |
| Primary Surface | `#18191B` | `#FFFFFF` |
| Elevated Surface | `#222426` | `#F4F4F3` |
| Border | `#34373B` | `#DDDFDF` |
| Strong Border | `#515459` | `#B9BDC0` |
| Primary Text | `#F1F2F3` | `#202122` |
| Secondary Text | `#C5C9CD` | `#505456` |
| Muted Text | `#9EA2A7` | `#626566` |
| Metallic Highlights | `#D5D7D8` / `#FFFFFF` | `#202122` / `#0C0D0E` |

### Metallic Gradient Tokens
- **Dark Mode Button:** `bg-linear-to-br from-white via-[#D5D7D8] to-[#A4A9AD] text-[#0C0D0E]`
- **Light Mode Button:** `bg-linear-to-br from-[#414448] via-[#202122] to-[#0C0D0E] text-white`
- **Heading Gradient (Dark):** `bg-linear-to-r from-white via-[#C5C9CD] to-[#9EA2A7]`
- **Heading Gradient (Light):** `bg-linear-to-r from-[#202122] via-[#505456] to-[#626566]`

---

## 5. Database Schema & User Entity

The `users` table is customized to meet institutional identity requirements:

```text
Table: users
├── emp_id (unsignedBigInteger, Primary Key, Non-incrementing)
├── college_id (varchar 20, Unique, e.g. "cse_arsh10000")
├── name (varchar 50)
├── college_email_id (varchar 100, Unique, e.g. "cse_arsh10000@gndec.ac.in")
├── password (varchar 255, Bcrypt hashed automatically via Eloquent cast)
├── role (enum: 'staff', 'teacher', 'hod', 'establishment', 'principal', 'admin')
├── designation (enum: 'professor', 'associate_professor', 'assistant_professor', 'hod')
├── status (enum: 'active', 'inactive', 'retired', 'suspended', default: 'active')
├── remember_token (nullable, populated only upon explicit "Remember Me" login)
└── timestamps (created_at, updated_at)
```

Sessions and password resets reference `emp_id` as their foreign key.

---

## 6. Authentication Architecture (Planned & In Progress)

- **Sanctum SPA Mode:** Uses CSRF cookies (`/sanctum/csrf-cookie`) followed by `/api/v1/login`.
- **First-Party Security:** Relies on HTTP-only session cookies (`cpms_session`) to protect credentials from XSS attacks.
- **Access Control:** No public self-registration. All accounts originate from institutional provisioning.
