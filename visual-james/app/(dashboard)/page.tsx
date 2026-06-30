export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground text-sm mt-1">
          Resumen general de la agencia
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-lg border border-border p-5">
          <p className="text-sm text-muted-foreground">Clientes activos</p>
          <p className="text-3xl font-semibold mt-1">—</p>
        </div>
        <div className="rounded-lg border border-border p-5">
          <p className="text-sm text-muted-foreground">Proyectos en curso</p>
          <p className="text-3xl font-semibold mt-1">—</p>
        </div>
        <div className="rounded-lg border border-border p-5">
          <p className="text-sm text-muted-foreground">Ingresos del mes</p>
          <p className="text-3xl font-semibold mt-1">—</p>
        </div>
      </div>

      <p className="text-sm text-muted-foreground">
        Este resumen se conecta a datos reales cuando construyamos el módulo
        de Clientes y Finanzas.
      </p>
    </div>
  );
}
