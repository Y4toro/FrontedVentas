import { useEffect, useState } from "react";
import { getClientes } from "../../services/apis/ClientesServicio";
import type { Cliente } from "../../types/Cliente";

export function ClientesTable() {
  const [clientes, setClientes] = useState<Cliente[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getClientes();
        setClientes(data);
      } catch (err) {
        setError("Error al cargar clientes");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <p>Cargando clientes...</p>;
  if (error) return <p className="text-danger">{error}</p>;

  return (
    <table className="table table-striped table-hover">
      <thead className="table-dark">
        <tr>
          <th>CI</th>
          <th>Nombre</th>
          <th>Apellido Paterno</th>
          <th>Apellido Materno</th>
          <th>Correos</th>
        </tr>
      </thead>
      <tbody>
        {clientes.map((cliente) => (
          <tr key={cliente.ci}>
            <td>{cliente.ci}</td>
            <td>{cliente.nombre}</td>
            <td>{cliente.apellidoPaterno}</td>
            <td>{cliente.apellidoMaterno}</td>
            <td>
              {cliente.correos && cliente.correos.length > 0
                ? cliente.correos
                    .map((c: any) => c.correoElectronico)
                    .join(", ")
                : "Sin correos"}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
