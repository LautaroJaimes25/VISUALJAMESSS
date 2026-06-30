import { login } from "./actions";

export default function LoginPage({
  searchParams,
}: {
  searchParams: { error?: string };
}) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-secondary/30">
      <div className="w-full max-w-sm rounded-lg border border-border bg-background p-8">
        <h1 className="text-xl font-semibold tracking-tight mb-1">Visual James</h1>
        <p className="text-sm text-muted-foreground mb-6">
          Ingresá a tu panel de gestión
        </p>

        <form action={login} className="space-y-4">
          <div>
            <label htmlFor="email" className="text-sm font-medium">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              className="mt-1 w-full rounded-md border border-border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-accent"
              placeholder="vos@visualjames.com"
            />
          </div>
          <div>
            <label htmlFor="password" className="text-sm font-medium">
              Contraseña
            </label>
            <input
              id="password"
              name="password"
              type="password"
              required
              className="mt-1 w-full rounded-md border border-border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-accent"
              placeholder="••••••••"
            />
          </div>

          {searchParams.error && (
            <p className="text-sm text-destructive">{searchParams.error}</p>
          )}

          <button
            type="submit"
            className="w-full rounded-md bg-primary text-primary-foreground text-sm font-medium py-2 hover:opacity-90 transition-opacity"
          >
            Entrar
          </button>
        </form>
      </div>
    </div>
  );
}
