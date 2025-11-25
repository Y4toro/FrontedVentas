import { useState } from "react";
import {
  postCliente,
  postDireccion,
  postPedido,
  postDetallePedido,
  postVenta,
} from "../../services/apis/PostServicio";

type FormType = "cliente" | "direccion" | "pedido" | "detallePedido" | "venta";

export function FormulariosPOST() {
  const [activeForm, setActiveForm] = useState<FormType>("cliente");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  // Estados para cada formulario
  const [clienteData, setClienteData] = useState({
    ci: "",
    nombre: "",
    apellidoPaterno: "",
    apellidoMaterno: "",
    correo: "",
  });

  const [direccionData, setDireccionData] = useState({
    direccion: "",
    codigoDireccion: "",
    latitud: "",
    longitud: "",
  });

  const [pedidoData, setPedidoData] = useState({
    codigoPedido: "",
    codigoEmpleado: "",
    nombreCliente: "",
    ci: "",
    codigoPromocion: "",
    envioDireccion: "",
    fechaEntrega: "",
  });

  const [detallePedidoData, setDetallePedidoData] = useState({
    codigoPedido: "",
    codigoProducto: "",
    producto: "",
    cantidad: "",
    promocion: "",
  });

  const [ventaData, setVentaData] = useState({
    idPedido: "",
    codigoTransaccion: "",
  });

  // Manejadores de envío
  const handleClienteSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await postCliente(clienteData);
      setMessage({ type: "success", text: "✓ Cliente creado exitosamente" });
      setClienteData({
        ci: "",
        nombre: "",
        apellidoPaterno: "",
        apellidoMaterno: "",
        correo: "",
      });
    } catch (error) {
      setMessage({ type: "error", text: "✗ Error al crear cliente" });
    } finally {
      setLoading(false);
    }
  };

  const handleDireccionSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await postDireccion({
        ...direccionData,
        latitud: parseFloat(direccionData.latitud),
        longitud: parseFloat(direccionData.longitud),
      });
      setMessage({ type: "success", text: "✓ Dirección creada exitosamente" });
      setDireccionData({
        direccion: "",
        codigoDireccion: "",
        latitud: "",
        longitud: "",
      });
    } catch (error) {
      setMessage({ type: "error", text: "✗ Error al crear dirección" });
    } finally {
      setLoading(false);
    }
  };

  const handlePedidoSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await postPedido({
        ...pedidoData,
        codigoEmpleado: parseInt(pedidoData.codigoEmpleado),
      });
      setMessage({ type: "success", text: "✓ Pedido creado exitosamente" });
      setPedidoData({
        codigoPedido: "",
        codigoEmpleado: "",
        nombreCliente: "",
        ci: "",
        codigoPromocion: "",
        envioDireccion: "",
        fechaEntrega: "",
      });
    } catch (error) {
      setMessage({ type: "error", text: "✗ Error al crear pedido" });
    } finally {
      setLoading(false);
    }
  };

  const handleDetallePedidoSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await postDetallePedido(detallePedidoData);
      setMessage({
        type: "success",
        text: "✓ Detalle de pedido creado exitosamente",
      });
      setDetallePedidoData({
        codigoPedido: "",
        codigoProducto: "",
        producto: "",
        cantidad: "",
        promocion: "",
      });
    } catch (error) {
      setMessage({ type: "error", text: "✗ Error al crear detalle de pedido" });
    } finally {
      setLoading(false);
    }
  };

  const handleVentaSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await postVenta({
        idPedido: parseInt(ventaData.idPedido),
        codigoTransaccion: parseInt(ventaData.codigoTransaccion),
      });
      setMessage({ type: "success", text: "✓ Venta creada exitosamente" });
      setVentaData({ idPedido: "", codigoTransaccion: "" });
    } catch (error) {
      setMessage({ type: "error", text: "✗ Error al crear venta" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "2rem", maxWidth: "900px", margin: "0 auto" }}>
      <h1>Formularios de Agregación</h1>

      {/* Botones de navegación */}
      <div
        style={{
          marginBottom: "2rem",
          display: "flex",
          gap: "1rem",
          flexWrap: "wrap",
        }}
      >
        {[
          { id: "cliente", label: "Agregar Cliente" },
          { id: "direccion", label: "Agregar Dirección" },
          { id: "pedido", label: "Agregar Pedido" },
          { id: "detallePedido", label: "Detalle Pedido" },
          { id: "venta", label: "Agregar Venta" },
        ].map((btn) => (
          <button
            key={btn.id}
            onClick={() => setActiveForm(btn.id as FormType)}
            className={`btn ${
              activeForm === btn.id ? "btn-primary" : "btn-outline-primary"
            }`}
          >
            {btn.label}
          </button>
        ))}
      </div>

      {/* Mensajes */}
      {message && (
        <div
          className={`alert alert-${
            message.type === "success" ? "success" : "danger"
          }`}
        >
          {message.text}
        </div>
      )}

      {/* Formularios */}
      <div
        style={{
          backgroundColor: "#2a2a2a",
          padding: "2rem",
          borderRadius: "8px",
        }}
      >
        {/* Formulario Cliente */}
        {activeForm === "cliente" && (
          <form onSubmit={handleClienteSubmit}>
            <h3>Agregar Cliente</h3>
            <div className="mb-3">
              <label>CI:</label>
              <input
                type="text"
                className="form-control"
                value={clienteData.ci}
                onChange={(e) =>
                  setClienteData({ ...clienteData, ci: e.target.value })
                }
                required
              />
            </div>
            <div className="mb-3">
              <label>Nombre:</label>
              <input
                type="text"
                className="form-control"
                value={clienteData.nombre}
                onChange={(e) =>
                  setClienteData({ ...clienteData, nombre: e.target.value })
                }
                required
              />
            </div>
            <div className="mb-3">
              <label>Apellido Paterno:</label>
              <input
                type="text"
                className="form-control"
                value={clienteData.apellidoPaterno}
                onChange={(e) =>
                  setClienteData({
                    ...clienteData,
                    apellidoPaterno: e.target.value,
                  })
                }
                required
              />
            </div>
            <div className="mb-3">
              <label>Apellido Materno:</label>
              <input
                type="text"
                className="form-control"
                value={clienteData.apellidoMaterno}
                onChange={(e) =>
                  setClienteData({
                    ...clienteData,
                    apellidoMaterno: e.target.value,
                  })
                }
                required
              />
            </div>
            <div className="mb-3">
              <label>Correo:</label>
              <input
                type="email"
                className="form-control"
                value={clienteData.correo}
                onChange={(e) =>
                  setClienteData({ ...clienteData, correo: e.target.value })
                }
                required
              />
            </div>
            <button
              type="submit"
              className="btn btn-success"
              disabled={loading}
            >
              {loading ? "Creando..." : "Crear Cliente"}
            </button>
          </form>
        )}

        {/* Formulario Dirección */}
        {activeForm === "direccion" && (
          <form onSubmit={handleDireccionSubmit}>
            <h3>Agregar Dirección</h3>
            <div className="mb-3">
              <label>Dirección (ej: Tarija/Cercado/Mercado la loma):</label>
              <input
                type="text"
                className="form-control"
                value={direccionData.direccion}
                onChange={(e) =>
                  setDireccionData({
                    ...direccionData,
                    direccion: e.target.value,
                  })
                }
                placeholder="Tarija/Cercado/Mercado"
                required
              />
            </div>
            <div className="mb-3">
              <label>Código Dirección:</label>
              <input
                type="text"
                className="form-control"
                value={direccionData.codigoDireccion}
                onChange={(e) =>
                  setDireccionData({
                    ...direccionData,
                    codigoDireccion: e.target.value,
                  })
                }
                required
              />
            </div>
            <div className="mb-3">
              <label>Latitud:</label>
              <input
                type="number"
                className="form-control"
                value={direccionData.latitud}
                onChange={(e) =>
                  setDireccionData({
                    ...direccionData,
                    latitud: e.target.value,
                  })
                }
                step="any"
                required
              />
            </div>
            <div className="mb-3">
              <label>Longitud:</label>
              <input
                type="number"
                className="form-control"
                value={direccionData.longitud}
                onChange={(e) =>
                  setDireccionData({
                    ...direccionData,
                    longitud: e.target.value,
                  })
                }
                step="any"
                required
              />
            </div>
            <button
              type="submit"
              className="btn btn-success"
              disabled={loading}
            >
              {loading ? "Creando..." : "Crear Dirección"}
            </button>
          </form>
        )}

        {/* Formulario Pedido */}
        {activeForm === "pedido" && (
          <form onSubmit={handlePedidoSubmit}>
            <h3>Agregar Pedido</h3>
            <div className="mb-3">
              <label>Código Pedido:</label>
              <input
                type="text"
                className="form-control"
                value={pedidoData.codigoPedido}
                onChange={(e) =>
                  setPedidoData({ ...pedidoData, codigoPedido: e.target.value })
                }
                required
              />
            </div>
            <div className="mb-3">
              <label>Código Empleado:</label>
              <input
                type="number"
                className="form-control"
                value={pedidoData.codigoEmpleado}
                onChange={(e) =>
                  setPedidoData({
                    ...pedidoData,
                    codigoEmpleado: e.target.value,
                  })
                }
                required
              />
            </div>
            <div className="mb-3">
              <label>Nombre Cliente:</label>
              <input
                type="text"
                className="form-control"
                value={pedidoData.nombreCliente}
                onChange={(e) =>
                  setPedidoData({
                    ...pedidoData,
                    nombreCliente: e.target.value,
                  })
                }
                required
              />
            </div>
            <div className="mb-3">
              <label>CI:</label>
              <input
                type="text"
                className="form-control"
                value={pedidoData.ci}
                onChange={(e) =>
                  setPedidoData({ ...pedidoData, ci: e.target.value })
                }
                required
              />
            </div>
            <div className="mb-3">
              <label>Código Promoción:</label>
              <input
                type="text"
                className="form-control"
                value={pedidoData.codigoPromocion}
                onChange={(e) =>
                  setPedidoData({
                    ...pedidoData,
                    codigoPromocion: e.target.value,
                  })
                }
                required
              />
            </div>
            <div className="mb-3">
              <label>Envío Dirección (ej: Tarija/Cercado/Mercado):</label>
              <input
                type="text"
                className="form-control"
                value={pedidoData.envioDireccion}
                onChange={(e) =>
                  setPedidoData({
                    ...pedidoData,
                    envioDireccion: e.target.value,
                  })
                }
                placeholder="Tarija/Cercado/Mercado"
                required
              />
            </div>
            <div className="mb-3">
              <label>Fecha Entrega (dd/MM/yyyy):</label>
              <input
                type="text"
                className="form-control"
                value={pedidoData.fechaEntrega}
                onChange={(e) =>
                  setPedidoData({ ...pedidoData, fechaEntrega: e.target.value })
                }
                placeholder="12/12/2025"
                required
              />
            </div>
            <button
              type="submit"
              className="btn btn-success"
              disabled={loading}
            >
              {loading ? "Creando..." : "Crear Pedido"}
            </button>
          </form>
        )}

        {/* Formulario Detalle Pedido */}
        {activeForm === "detallePedido" && (
          <form onSubmit={handleDetallePedidoSubmit}>
            <h3>Agregar Detalle de Pedido</h3>
            <div className="mb-3">
              <label>Código Pedido:</label>
              <input
                type="text"
                className="form-control"
                value={detallePedidoData.codigoPedido}
                onChange={(e) =>
                  setDetallePedidoData({
                    ...detallePedidoData,
                    codigoPedido: e.target.value,
                  })
                }
                required
              />
            </div>
            <div className="mb-3">
              <label>
                Código Producto (separado por comas, ej: 0003,0002):
              </label>
              <input
                type="text"
                className="form-control"
                value={detallePedidoData.codigoProducto}
                onChange={(e) =>
                  setDetallePedidoData({
                    ...detallePedidoData,
                    codigoProducto: e.target.value,
                  })
                }
                placeholder="0003,0002"
                required
              />
            </div>
            <div className="mb-3">
              <label>
                Producto (separado por comas, ej: leche evaporada,leche
                liquida):
              </label>
              <input
                type="text"
                className="form-control"
                value={detallePedidoData.producto}
                onChange={(e) =>
                  setDetallePedidoData({
                    ...detallePedidoData,
                    producto: e.target.value,
                  })
                }
                placeholder="leche evaporada,leche liquida"
                required
              />
            </div>
            <div className="mb-3">
              <label>Cantidad (separado por comas, ej: 7,2):</label>
              <input
                type="text"
                className="form-control"
                value={detallePedidoData.cantidad}
                onChange={(e) =>
                  setDetallePedidoData({
                    ...detallePedidoData,
                    cantidad: e.target.value,
                  })
                }
                placeholder="7,2"
                required
              />
            </div>
            <div className="mb-3">
              <label>Promoción:</label>
              <input
                type="text"
                className="form-control"
                value={detallePedidoData.promocion}
                onChange={(e) =>
                  setDetallePedidoData({
                    ...detallePedidoData,
                    promocion: e.target.value,
                  })
                }
                required
              />
            </div>
            <button
              type="submit"
              className="btn btn-success"
              disabled={loading}
            >
              {loading ? "Creando..." : "Crear Detalle Pedido"}
            </button>
          </form>
        )}

        {/* Formulario Venta */}
        {activeForm === "venta" && (
          <form onSubmit={handleVentaSubmit}>
            <h3>Agregar Venta</h3>
            <div className="mb-3">
              <label>ID Pedido:</label>
              <input
                type="number"
                className="form-control"
                value={ventaData.idPedido}
                onChange={(e) =>
                  setVentaData({ ...ventaData, idPedido: e.target.value })
                }
                required
              />
            </div>
            <div className="mb-3">
              <label>Código Transacción:</label>
              <input
                type="number"
                className="form-control"
                value={ventaData.codigoTransaccion}
                onChange={(e) =>
                  setVentaData({
                    ...ventaData,
                    codigoTransaccion: e.target.value,
                  })
                }
                required
              />
            </div>
            <button
              type="submit"
              className="btn btn-success"
              disabled={loading}
            >
              {loading ? "Creando..." : "Crear Venta"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
