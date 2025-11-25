import { DashboardLayout } from "../templates/DashboardLayout";
import {
  IconDashboard,
  IconClientes,
  IconProducto,
  IconStadisticas,
  IconPromocion,
} from "../atomics/Icons";

export function Dashboard() {
  const menuItems = [
    { icon: <IconDashboard />, label: "Dashboard", href: "#" },
    { icon: <IconClientes />, label: "Customers", href: "#" },
    { icon: <IconProducto />, label: "Products", href: "#" },
    { icon: <IconStadisticas />, label: "Reports", href: "#" },
    { icon: <IconPromocion />, label: "Promociones", href: "#" },
  ];

  const cards = [
    { title: "Ventas totales", value: "$25,024" },
    { title: "Pedidos totales", value: "$25,024" },
  ];

  return (
    <DashboardLayout
      sidebarTitle="Ventas"
      menuItems={menuItems}
      headerTitle="Panel de Control"
      headerSubtitle="un pequeño contexto del a pag"
      cards={cards}
    />
  );
}
