import { useEffect, useState } from "react";
import { getPromociones } from "../../services/apis/PromocionesServicio";
import type { Promocion } from "../../types/Cliente";

export function PromocionesTable() {
  const [promociones, setPromociones] = useState<Promocion[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getPromociones();
        setPromociones(data);
      } catch (err) {
        setError("Error al cargar promociones");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <p>Cargando promociones...</p>;
  if (error) return <p className="text-danger">{error}</p>;

  return (
    <table className="table table-striped table-hover">
      <thead className="table-dark">
        <tr>
          <th>Código</th>
          <th>Nombre</th>
          <th>Descuento (%)</th>
          <th>Descripción</th>
          <th>Fecha Inicio</th>
          <th>Fecha Fin</th>
        </tr>
      </thead>
      <tbody>
        {promociones.map((promo) => (
          <tr key={promo.codigoPromocion}>
            <td>{promo.codigoPromocion}</td>
            <td>{promo.nombrePromocion}</td>
            <td>{promo.descuento}%</td>
            <td>{promo.descripcion}</td>
            <td>{promo.fechaInicio}</td>
            <td>{promo.fechaFin}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
