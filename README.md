# SPD — Satuan Penegak Disiplin

SPD is a modern prototype website for **Satuan Penegak Disiplin**, an organization focused on discipline, integrity, leadership, and positive action.

The website simulates an organization information and member registration system. Visitors can learn about SPD, submit a registration form, view public registration statistics, and check current weather information for Jakarta.

> **Project status:** This is an educational and experimental prototype. It is not an official SPD registration system.

## ✨ Features

- **Landing page** with SPD introduction, values, programs, registration steps, and public statistics.
- **Member registration form** with field-level validation, inline error messages, loading states, and success/error feedback.
- **Supabase registration storage** for saving member applications to PostgreSQL.
- **Public registration dashboard** with total applicants, division distribution, applicant names, registration dates, search, division filtering, and date sorting.
- **Supabase Realtime** updates for the public dashboard when registrations change.
- **Privacy-aware public data**: email addresses and WhatsApp numbers are excluded from the dashboard view.
- **Light Mode and Dark Mode** with a persistent user preference.
- **Live weather widget** for Jakarta using the FastAPI weather endpoint and Open-Meteo data.
- **Responsive design** for desktop, tablet, and mobile screens.
- **Accessible feedback states** for loading, empty results, connection errors, and form errors.

## 🧰 Technology Stack

| Technology | Purpose |
| --- | --- |
| React | Frontend user interface and component architecture |
| Vite | Development server and production build tool |
| React Router | Client-side page navigation |
| Supabase JavaScript Client | Registration database access and Realtime subscription |
| PostgreSQL | Database provided through Supabase |
| FastAPI | Backend API for weather data |
| httpx | HTTP client used by the FastAPI weather service |
| Open-Meteo | External real-time weather data provider |
| Lucide React | Interface icons |
| CSS | Styling, theming, animations, and responsive layouts |

## 🖼️ Website Preview

Replace the placeholder below with a real screenshot when one is available:

![SPD website preview placeholder](https://placehold.co/1200x700/F6C323/191A18?text=SPD+Website+Preview)

Suggested local screenshot path:

```text
docs/images/spd-preview.png
```

## 📁 Project Structure

```text
.
├── backend/
│   ├── main.py              # FastAPI weather endpoint
│   └── requirements.txt     # Python dependencies
├── src/
│   ├── assets/              # Static image assets
│   ├── components/          # Reusable UI components
│   ├── constants/           # Shared application constants
│   ├── context/             # Global React context, including theme state
│   ├── hooks/               # Reusable data and UI hooks
│   ├── pages/               # Home, registration, and dashboard pages
│   ├── services/            # Supabase and weather service logic
│   ├── utils/               # Validation helpers
│   ├── App.jsx              # Application routes
│   ├── main.jsx             # React entry point
│   └── index.css            # Global styles and responsive layout rules
├── supabase/
│   └── schema.sql           # Database table, indexes, RLS, view, and Realtime setup
├── index.html               # Vite HTML entry point
├── vite.config.js           # Vite configuration and API proxy
└── package.json             # Scripts and JavaScript dependencies
```

## 🚀 Installation and Local Setup

### Prerequisites

- Node.js and npm
- Python 3.10 or newer for the optional FastAPI service
- A Supabase project for registration features

### 1. Clone the repository

Use the repository URL assigned to your project:

```bash
git clone <repository-url>
cd spd
```

### 2. Install frontend dependencies

```bash
npm install
```

### 3. Configure Supabase environment variables

Create a `.env` file in the project root. The repository does not include real credentials:

```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
```

Only the public Supabase URL and anonymous key belong in the frontend environment. Never add a Supabase service-role key to `.env` files that are exposed to the browser or commit it to the repository.

### 4. Configure the database

1. Open the **SQL Editor** in your Supabase project.
2. Run the complete script from [`supabase/schema.sql`](supabase/schema.sql).
3. Confirm that the `registrations` table, `registration_public` view, RLS policy, indexes, and Realtime publication have been created.

The public dashboard reads from `registration_public`, which contains only `id`, `full_name`, `division`, and `created_at`. Email and WhatsApp values remain in the protected base table.

### 5. Start the FastAPI weather service

From the project root:

```bash
cd backend
python -m venv .venv
```

Activate the virtual environment:

**Windows PowerShell**

```powershell
.\.venv\Scripts\Activate.ps1
```

**macOS/Linux**

```bash
source .venv/bin/activate
```

Install dependencies and start the API:

```bash
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

### 6. Start the frontend

Open another terminal at the project root:

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in a browser. Vite proxies `/api` requests to the FastAPI service at `http://127.0.0.1:8000` during local development.

If FastAPI is unavailable, the weather service can fall back to Open-Meteo directly from the frontend. Registration and dashboard data still require a working Supabase configuration.

## 🗄️ Database Overview

The `registrations` table stores:

- `id` — UUID primary key
- `full_name` — applicant name
- `email` — applicant email, protected from public dashboard reads
- `whatsapp` — applicant phone number, protected from public dashboard reads
- `division` — selected SPD division
- `motivation` — optional motivation text, limited to 500 characters
- `created_at` — registration timestamp

The SQL script also enables Row Level Security, permits public registration inserts, exposes only safe public fields through `registration_public`, adds search/filter indexes, and enables Supabase Realtime for dashboard refreshes.

## 📌 Project Information

### Status

Prototype / Educational Project

### License

No license has been specified in this repository yet. Please add a license file before distributing or reusing the project publicly.

### Contributing

Contributions are welcome:

1. Fork the repository.
2. Create a focused feature branch.
3. Make the change and keep the existing visual identity intact.
4. Run the quality checks:

   ```bash
   npm run lint
   npm run build
   ```

5. Open a pull request with a short description and screenshots for UI changes.

### Contact

The contact details currently displayed by the website are:

- Email: [spd@stis.ac.id](mailto:spd@stis.ac.id)
- Instagram: [@spdstis](https://www.instagram.com/spdstis/)
- X: [@spdstis](https://x.com/spdstis)

## ✅ Available Scripts

```bash
npm run dev      # Start the Vite development server
npm run build    # Build the frontend for production
npm run preview  # Preview the production build locally
npm run lint     # Run ESLint
```
