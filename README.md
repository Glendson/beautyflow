# BeautyFlow — Product Operating System for Aesthetic Clinics

BeautyFlow is a multi-tenant SaaS platform designed to centralize clinic operations, improve scheduling efficiency, and increase revenue visibility. Built with a focus on scalability and clean architecture, it serves as the all-in-one operating system for aesthetic clinics, spas, and wellness studios.

---

## 🚀 Vision

BeautyFlow aims to empower clinic owners by providing:
* **Efficient Scheduling:** Manage appointments, employees, and rooms with ease.
* **Business Insights:** Real-time analytics and performance metrics.
* **Multi-Tenancy:** Secure data isolation for each clinic.
* **Global Ready:** Built-in support for internationalization (i18n).

---

## 🛠️ Tech Stack

* **Framework:** [Next.js](https://nextjs.org/) (App Router)
* **Backend as a Service:** [Supabase](https://supabase.com/) (Auth, Database, Storage)
* **Styling:** [Tailwind CSS v4](https://tailwindcss.com/)
* **Database Access:** Supabase SSR & JS Client
* **Testing:** [Vitest](https://vitest.dev/)
* **Languages:** TypeScript

---

## 🏗️ Architecture

BeautyFlow follows **Domain-Driven Design (DDD)** and **Clean Architecture** principles to ensure maintainability and scalability.

### Layers:
1. **Domain Layer:** Core business entities and rules (located in `src/domain`).
2. **Application Layer:** Use cases and business logic orchestrators (located in `src/application`).
3. **Infrastructure Layer:** External concerns like database access, repositories, and API clients (located in `src/infrastructure`).
4. **Presentation Layer:** Next.js pages and components (located in `src/app` and `src/components`).

### Key Patterns:
* **Repository Pattern:** Abstracting data access to allow for future backend migrations (e.g., to .NET).
* **Result Pattern:** Standardizing operation outcomes to handle success and failure gracefully.
* **Multi-Tenancy:** Strict data isolation enforced via `clinic_id` and Supabase Row Level Security (RLS).

---

## 📂 Folder Structure

```text
src/
├── app/              # Next.js App Router pages and layouts
├── application/      # Use cases (Service layer)
├── domain/           # Core entities and business rules
├── infrastructure/   # Repositories and external integrations
├── components/       # UI components (shared)
├── lib/              # Shared utilities (auth, result, etc.)
└── tests/            # Vitest unit and integration tests
```

---

## 🏁 Getting Started

### Prerequisites

* Node.js (Latest LTS)
* npm / yarn / pnpm
* A Supabase project

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/your-repo/beautyflow.git
   cd beautyflow
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   Create a `.env.local` file in the root directory:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```


4. Run the development server:
```bash
   npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

---

## 📦 Database Setup & Migrations

This project uses **Supabase Migrations** to manage database schema changes. Never execute SQL directly in the Supabase Dashboard—always use migrations.

### Initial Setup

The database schema is already set up with 6 migrations. To pull the current remote schema locally:

```bash
npm run db:push

---

## 🧪 Testing
Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

---

## 📦 Database Setup & Migrations

This project uses **Supabase Migrations** to manage database schema changes. Never execute SQL directly in the Supabase Dashboard—always use migrations.

### Initial Setup

The database schema is already set up with 6 migrations. To pull the current remote schema locally:

```bash
npm run db:push
```

### Database Commands

| Command | Description |
|---------|-------------|
| `npm run db:push` | Apply pending migrations to the database |
| `npm run db:pull` | Pull the remote database schema and generate a new migration |
| `npm run db:reset` | Reset the local database and rerun all migrations |
| `npm run db:types` | Generate TypeScript types from the database schema |
| `npm run seed` | Seed test data using the admin seed script |

### Creating a New Migration

1. Create a new SQL file in `/supabase/migrations/` with this naming pattern:
   ```
   YYYYMMDDHHMMSS_descriptive_name.sql
   ```
   Example: `20260408120000_add_billing_table.sql`

2. Write your migration SQL (use `docs/MIGRATION_GUIDE.md` as reference).

3. Test locally:
   ```bash
   npm run db:push --dry-run
   ```

4. If valid, apply:
   ```bash
   npm run db:push
   ```

5. Generate types:
   ```bash
   npm run db:types
   ```

6. Commit:
   ```bash
   git add supabase/migrations/YYYYMMDDHHMMSS_*.sql
   git commit -m "chore: add [entity] table migration"
   ```

### Multi-Tenancy & RLS

Every new table **must** have:
1. A `clinic_id` column (or inherit via foreign key)
2. RLS enabled
3. A policy isolating by `clinic_id`

For detailed migration patterns and best practices, see [docs/MIGRATION_GUIDE.md](docs/MIGRATION_GUIDE.md).

---

## 🧪 Testing

Run unit and integration tests using Vitest:

```bash
npm test
```

---

## 📜 Definition of Done

A feature is considered complete when:
- UI works correctly and follows the design system.
- Business rules are strictly enforced.
- Tests cover the new logic.
- Multi-tenancy is respected (data isolation via `clinic_id`).
- No console errors or linting warnings.

---

## 🌍 Internationalization

BeautyFlow supports multiple languages:
* English (en)
* Portuguese (pt)
* Spanish (es)
* French (fr)

---

## 🛡️ License

This project is private and intended for the BeautyFlow SaaS platform.

## Banco de Dados — Workflow de Migrations

Este repositório utiliza **Supabase Migrations** para gerenciar o schema do banco. Siga as regras abaixo para todas as mudanças de banco de dados:

- **Nunca** execute SQL diretamente no painel do Supabase para mudanças estruturais em produção. Sempre crie uma migration.
- Coloque as migrations em: `/supabase/migrations/`
- Nome das migrations: `YYYYMMDDHHMMSS_nome_descritivo.sql` (ex: `20260615103000_add_payments_table.sql`).

Fluxo recomendado:

1. (Opcional) Faça login no Supabase CLI:

```bash
supabase login
```

2. (Opcional) Linke ao projeto remoto usando o `project-ref` (ex: encontrado em `.env.local`):

```bash
supabase link --project-ref epkkwyrebbsyeougwswd
```

3. Para importar o schema remoto (gera base local):

```bash
npm run db:pull
```

4. Criar uma nova migration:

- Manual: crie um arquivo `.sql` em `/supabase/migrations/` usando o padrão de timestamp.
- Teste localmente com um dry-run:

```bash
npm run db:push -- --dry-run
```

5. Aplicar migrations localmente / em ambiente de staging:

```bash
npm run db:push
```

6. Reset local (apagar DB local e reaplicar migrations):

```bash
npm run db:reset
```

7. Gerar tipos TypeScript a partir do schema:

```bash
npm run db:types
```

8. Seed de teste (opcional):

```bash
npm run seed
```

Notas importantes:

- Para executar `db:pull` ou operações remotas é preciso estar autenticado com o Supabase CLI (`supabase login`) ou definir a variável de ambiente `SUPABASE_ACCESS_TOKEN`. Não envie tokens por chat.
- Antes de abrir PRs que mudam o banco, inclua a migration gerada e um breve descritivo no commit message.
- Sempre inclua RLS e policies nas migrations quando criar/alterar tabelas que armazenam dados multi-tenant.

