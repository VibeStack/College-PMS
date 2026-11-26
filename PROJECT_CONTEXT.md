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

## 6. Authentication Architecture & Login Workflow

- **Sanctum SPA Mode:** Uses CSRF cookies (`/sanctum/csrf-cookie`) followed by `/api/v1/auth/login`.
- **First-Party Security:** Relies on HTTP-only session cookies (`cpms_session`) to protect credentials from XSS attacks.
- **Access Control:** No public self-registration. All accounts originate from institutional provisioning.
- **Two-Step Presentation:**
  - `Step1Credentials`: Native React Hook Form with `college_email_id` and `password`.
  - `Step2LoginSuccess`: Displayed after authenticating with verified status badge and safe guidance.
- **Provisional API Request:**
  - Method: `POST /api/v1/auth/login`
  - Body: `{ "college_email_id": "...", "password": "..." }`
  - Headers: `Accept: "application/json"`, `withCredentials: true`.
- **Provisional API Response:**
  - `{ "success": true, "data": { "emp_id": 10000, "name": "...", "role": "teacher" } }`

---

## 7. Reusable FormControls Architecture (`client/src/common/FormControls/`)

Centralized context-driven input controls utilizing `react-hook-form` and `formControlTokens.js`:
- `formControlTokens.js`: Centralized styling tokens for inputs, textareas, heights, paddings, borders, states.
- `FormField.jsx`: Presentation wrapper managing label, optional/required indicators, helper/error text, and WAI-ARIA `aria-describedby`.
- `FormInput.jsx`: Native text, email, search, tel inputs with leading/trailing icon slots.
- `FormPassword.jsx`: Dedicated password input with accessible show/hide toggle.
- `FormSelect.jsx`: Native accessible select dropdown with custom chevron icon.
- `FormTextarea.jsx`: Vertical-resizable native textarea.
- `FormDatePicker.jsx`: Native HTML5 date picker preserving `YYYY-MM-DD`.
- `FormTimePicker.jsx`: Native HTML5 time picker preserving `HH:mm`.
- `FormPhoneInput.jsx`: Controlled telephone input with configurable country code pill (`+91`).
- `FormNumberStepper.jsx`: Controlled numeric stepper with accessible increment/decrement buttons and bounds checking.
- `FormCheckbox.jsx`: Native accessible boolean checkbox.
- `FormRadioGroup.jsx`: Native radio options grouped in semantic `<fieldset>` and `<legend>`.

---

## 8. Centralized SVG Icons & Brand Standardization (`client/src/icons/`)
- `icons/common/CPMSLogo.jsx`: Official finalized CPMS brand identity (rounded-square container with metallic gradient and white diamond geometry). Configurable via `className` and `iconClassName`. Centralized and reused across `LandingNavbar`, `LandingFooter`, `LoginHeader`, and `LoginBrandPanel`.
- `icons/common/FormControlIcons.jsx`: EyeOpenIcon, EyeOffIcon, ChevronDownIcon, ChevronUpIcon, CalendarIcon, ClockIcon, PlusIcon, MinusIcon, ErrorIcon, MailIcon, LockIcon, PhoneIcon.
- `icons/LoginPage/LoginIcons.jsx`: ArrowLeftIcon, ArrowRightIcon, ShieldCheckIcon, LoginSuccessIcon, SpinnerIcon. Default icon dimensions strictly constrained to 16–20px to prevent layout distortion.
- **Login Step Architecture:** Explicit step state (`"1"` = `Step1Credentials`, `"2"` = `Step2LoginSuccess`) with `INITIAL_STEP = "1"` enabling immediate local visual inspection in development mode (`isDevPreview`) while requiring genuine `AuthContext` authentication (`response?.success && response?.data`) in production. Root container uses `relative isolate overflow-hidden` for reliable background stacking.
