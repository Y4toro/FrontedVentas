import { useEffect, useState } from "react";
import { getPedidos } from "../../services/apis/PedidosServicio";
import type { Pedido } from "../../types/Cliente";

export function PedidosTable() {
  const [pedidos, setPedidos] = useState<Pedido[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getPedidos();
        setPedidos(data);
      } catch (err) {
        setError("Error al cargar pedidos");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <p>Cargando pedidos...</p>;
  if (error) return <p className="text-danger">{error}</p>;

  return (
    <table className="table table-striped table-hover">
      <thead className="table-dark">
        <tr>
          <th>Código Pedido</th>
          <th>Cliente</th>
          <th>Empleado ID</th>
          <th>Promoción</th>
          <th>Dirección</th>
          <th>Fecha Creación</th>
          <th>Fecha Entrega</th>
          <th>Productos</th>
        </tr>
      </thead>
      <tbody>
        {pedidos.map((pedido) => (
          <tr key={pedido.codigoPedido}>
            <td>{pedido.codigoPedido}</td>
            <td>{pedido.nombreCliente}</td>
            <td>{pedido.identificadorEmpleado}</td>
            <td>{pedido.codigoPromocion}</td>
            <td>{pedido.direccionEnvio}</td>
            <td>{new Date(pedido.fechaCreacion).toLocaleDateString()}</td>
            <td>{pedido.fechaEntrega}</td>
            <td>
              <small>
                {pedido.pedidos
                  .map((p) => `${p.nombreProducto} (${p.cantidad})`)
                  .join(", ")}
              </small>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
