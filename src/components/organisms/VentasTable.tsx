import { useEffect, useState } from "react";
import { getVentas } from "../../services/apis/VentasServicio";
import type { Venta } from "../../types/Cliente";

export function VentasTable() {
  const [ventas, setVentas] = useState<Venta[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getVentas();
        setVentas(data);
      } catch (err) {
        setError("Error al cargar ventas");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <p>Cargando ventas...</p>;
  if (error) return <p className="text-danger">{error}</p>;

  return (
    <table className="table table-striped table-hover">
      <thead className="table-dark">
        <tr>
          <th>Código Venta</th>
          <th>Código Pedido</th>
          <th>Fecha</th>
          <th>Monto Total</th>
          <th>Productos</th>
        </tr>
      </thead>
      <tbody>
        {ventas.map((venta) => (
          <tr key={venta.codigoVenta}>
            <td>{venta.codigoVenta}</td>
            <td>{venta.codigoPedido}</td>
            <td>{venta.fecha}</td>
            <td>${venta.montoTotal.toFixed(2)}</td>
            <td>
              <small>
                {venta.detallesVenta
                  .map((d) => `${d.nombreProducto} (${d.cantidad})`)
                  .join(", ")}
              </small>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
