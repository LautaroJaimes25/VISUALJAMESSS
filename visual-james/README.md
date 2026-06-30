# Visual James — Panel de gestión

Base del proyecto: Next.js 14 (App Router) + TypeScript + Tailwind + Supabase.

## 1. Instalar dependencias

Como acá no tengo acceso a internet para bajar paquetes, corré esto en tu compu, en la carpeta del proyecto:

```bash
npm install
```

## 2. Crear el proyecto en Supabase

1. Andá a https://supabase.com → New Project.
2. Copiá la URL y las keys desde Project Settings → API.
3. Pegalas en un archivo `.env.local` (copiá `.env.example` y completalo).

## 3. Correr la migración SQL

En el SQL Editor de Supabase, pegá y ejecutá el contenido de:
`supabase/migrations/0001_initial_schema.sql`

Esto crea las tablas (agencies, profiles, clients, projects, invoices,
calendar_events) con Row Level Security ya configurado por `agency_id`.

**Importante:** antes de registrar tu primer usuario, insertá manualmente
tu agencia en la tabla `agencies` (por ejemplo desde el SQL Editor):

```sql
insert into agencies (name, slug) values ('Visual James', 'visual-james');
```

El trigger `handle_new_user` asocia automáticamente a la primera agencia
creada cuando te registrás. Una vez que tengas multi-tenant real, este
trigger va a cambiar para pedir explícitamente el agency_id en el signup.

## 4. Levantar el proyecto

```bash
npm run dev
```

Abrí http://localhost:3000 — te va a redirigir a `/login`.

Para crear tu primer usuario, andá a Supabase → Authentication → Users →
Add user (o armamos juntos la página de registro en el próximo paso).

## 5. Instalar como app en el iPhone (PWA)

1. Deployá el proyecto (Vercel, ver más abajo) — la PWA necesita HTTPS, no funciona instalando desde localhost en el iPhone.
2. Abrí la URL en **Safari** (tiene que ser Safari, no Chrome — en iOS solo Safari puede instalar PWAs).
3. Tocá el ícono de compartir (el cuadrado con la flecha hacia arriba).
4. Elegí "Agregar a inicio".
5. Te va a quedar el ícono "VJ" en la pantalla principal, y al abrirlo entra a pantalla completa, sin la barra de Safari.

Los íconos que armé (`/public/icons`) son un placeholder simple con las
iniciales VJ sobre fondo oscuro. Cuando tengas un logo definido, reemplazá
esos PNGs (192x192, 512x512, y la versión maskable) y listo.

## Deploy en Vercel (rápido)

```bash
npm i -g vercel
vercel
```

Te va a pedir conectar tu cuenta y va a detectar Next.js automáticamente.
No te olvides de cargar las variables de entorno de Supabase en el dashboard
de Vercel (Settings → Environment Variables).

## Estado actual

✅ Arquitectura y estructura de carpetas
✅ Conexión a Supabase (client, server, middleware)
✅ Schema SQL con RLS multi-tenant
✅ Auth: login funcional
✅ Layout del dashboard con navegación
✅ PWA: instalable en iPhone/Android con ícono propio
⬜ Módulo Clientes (CRUD completo) — próximo paso
⬜ Módulo Proyectos
⬜ Módulo Calendario
⬜ Módulo Finanzas
⬜ Portal del cliente
⬜ Página de registro
