-- ============================================
-- Visual James - Schema inicial
-- Pensado multi-tenant desde el día 1 (agency_id)
-- ============================================

-- Extensión para UUIDs
create extension if not exists "uuid-ossp";

-- ============================================
-- AGENCIES (hoy solo existe Visual James, pero la tabla
-- ya soporta múltiples agencias para el futuro SaaS)
-- ============================================
create table agencies (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  slug text unique not null,
  created_at timestamptz not null default now()
);

-- ============================================
-- USERS (perfil extendido sobre auth.users)
-- ============================================
create table profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  agency_id uuid not null references agencies(id) on delete cascade,
  full_name text,
  role text not null default 'owner' check (role in ('owner', 'editor', 'client')),
  avatar_url text,
  created_at timestamptz not null default now()
);

-- ============================================
-- CLIENTS
-- ============================================
create table clients (
  id uuid primary key default uuid_generate_v4(),
  agency_id uuid not null references agencies(id) on delete cascade,
  name text not null,
  email text,
  phone text,
  instagram_handle text,
  status text not null default 'active' check (status in ('active', 'paused', 'churned')),
  monthly_fee numeric(10,2),
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ============================================
-- PROJECTS (entregables ligados a un cliente)
-- ============================================
create table projects (
  id uuid primary key default uuid_generate_v4(),
  agency_id uuid not null references agencies(id) on delete cascade,
  client_id uuid not null references clients(id) on delete cascade,
  title text not null,
  type text not null default 'short' check (type in ('short', 'long')),
  status text not null default 'pending' check (status in ('pending', 'in_progress', 'review', 'approved', 'delivered')),
  due_date date,
  revision_count int not null default 0,
  max_revisions int not null default 2,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ============================================
-- INVOICES
-- ============================================
create table invoices (
  id uuid primary key default uuid_generate_v4(),
  agency_id uuid not null references agencies(id) on delete cascade,
  client_id uuid not null references clients(id) on delete cascade,
  amount numeric(10,2) not null,
  status text not null default 'pending' check (status in ('pending', 'paid', 'overdue')),
  due_date date not null,
  paid_at timestamptz,
  created_at timestamptz not null default now()
);

-- ============================================
-- CALENDAR EVENTS
-- ============================================
create table calendar_events (
  id uuid primary key default uuid_generate_v4(),
  agency_id uuid not null references agencies(id) on delete cascade,
  client_id uuid references clients(id) on delete set null,
  title text not null,
  starts_at timestamptz not null,
  ends_at timestamptz,
  type text not null default 'meeting' check (type in ('meeting', 'deadline', 'recording')),
  created_at timestamptz not null default now()
);

-- ============================================
-- ROW LEVEL SECURITY
-- Filtra todo por agency_id usando el perfil del usuario logueado.
-- Esto es lo que permite, el día de mañana, tener N agencias
-- usando la misma app sin que se mezclen los datos.
-- ============================================

alter table agencies enable row level security;
alter table profiles enable row level security;
alter table clients enable row level security;
alter table projects enable row level security;
alter table invoices enable row level security;
alter table calendar_events enable row level security;

-- Helper: devuelve el agency_id del usuario autenticado
create or replace function auth_agency_id()
returns uuid
language sql
security definer
stable
as $$
  select agency_id from profiles where id = auth.uid()
$$;

-- Profiles: cada usuario ve su propio perfil y los de su agencia
create policy "profiles_select_same_agency" on profiles
  for select using (agency_id = auth_agency_id());
create policy "profiles_update_own" on profiles
  for update using (id = auth.uid());

-- Agencies: el usuario solo ve su propia agencia
create policy "agencies_select_own" on agencies
  for select using (id = auth_agency_id());

-- Clients
create policy "clients_all_same_agency" on clients
  for all using (agency_id = auth_agency_id())
  with check (agency_id = auth_agency_id());

-- Projects
create policy "projects_all_same_agency" on projects
  for all using (agency_id = auth_agency_id())
  with check (agency_id = auth_agency_id());

-- Invoices
create policy "invoices_all_same_agency" on invoices
  for all using (agency_id = auth_agency_id())
  with check (agency_id = auth_agency_id());

-- Calendar events
create policy "calendar_events_all_same_agency" on calendar_events
  for all using (agency_id = auth_agency_id())
  with check (agency_id = auth_agency_id());

-- ============================================
-- Trigger: crear perfil automáticamente al registrarse
-- (asume que ya existe una fila en agencies a la que asociarlo;
-- ajustar según el flujo de onboarding que definas)
-- ============================================
create or replace function handle_new_user()
returns trigger
language plpgsql
security definer
as $$
begin
  insert into profiles (id, agency_id, full_name, role)
  values (
    new.id,
    (select id from agencies order by created_at asc limit 1),
    new.raw_user_meta_data->>'full_name',
    'owner'
  );
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function handle_new_user();
