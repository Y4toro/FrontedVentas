import { useEffect, useState } from "react";
import { getProductosVentas } from "../../services/apis/PedidosServicio";
import type { ProductoVenta } from "../../services/apis/PedidosServicio";

export function ProductosVentasTable() {
  const [productos, setProductos] = useState<ProductoVenta[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getProductosVentas();
        setProductos(data);
      } catch (err) {
        setError("Error al cargar productos de ventas");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <p>Cargando productos...</p>;
  if (error) return <p className="text-danger">{error}</p>;

  return (
    <table className="table table-striped table-hover">
      <thead className="table-dark">
        <tr>
          <th>Código</th>
          <th>Nombre</th>
          <th>Precio</th>
        </tr>
      </thead>
      <tbody>
        {productos.map((producto) => (
          <tr key={producto.codigo}>
            <td>{producto.codigo}</td>
            <td>{producto.nombre}</td>
            <td>${producto.precio.toFixed(2)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
