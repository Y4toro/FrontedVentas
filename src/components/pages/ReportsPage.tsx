import { useState } from "react";
import { ClientesTable } from "../organisms/ClientesTable";
import { PedidosTable } from "../organisms/PedidosTable";
import { VentasTable } from "../organisms/VentasTable";
import { PromocionesTable } from "../organisms/PromocioneTable";
import { ProductosVentasTable } from "../organisms/ProductosVentasTable";

type ViewType = "clientes" | "pedidos" | "ventas" | "promociones" | "productos";

export function ReportsPage() {
  const [activeView, setActiveView] = useState<ViewType>("clientes");

  const buttons = [
    { id: "clientes", label: "Clientes", icon: "👥" },
    { id: "pedidos", label: "Pedidos", icon: "📦" },
    { id: "ventas", label: "Ventas", icon: "💰" },
    { id: "promociones", label: "Promociones", icon: "🎉" },
    { id: "productos", label: "Productos Ventas", icon: "🛒" },
  ];

  return (
    <div className="reports-container" style={{ padding: "2rem" }}>
      <h1>Reportes y Datos</h1>

      {/* Botones de navegación */}
      <div
        className="button-group"
        style={{ marginBottom: "2rem", display: "flex", gap: "1rem" }}
      >
        {buttons.map((btn) => (
          <button
            key={btn.id}
            onClick={() => setActiveView(btn.id as ViewType)}
            className={`btn ${
              activeView === btn.id ? "btn-primary" : "btn-outline-primary"
            }`}
            style={{ fontSize: "1rem", padding: "0.5rem 1rem" }}
          >
            {btn.icon} {btn.label}
          </button>
        ))}
      </div>

      {/* Contenido según la vista seleccionada */}
      <div className="table-container" style={{ overflowX: "auto" }}>
        {activeView === "clientes" && <ClientesTable />}
        {activeView === "pedidos" && <PedidosTable />}
        {activeView === "ventas" && <VentasTable />}
        {activeView === "promociones" && <PromocionesTable />}
        {activeView === "productos" && <ProductosVentasTable />}
      </div>
    </div>
  );
}
