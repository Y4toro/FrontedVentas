import { useState } from "react";
import { Dashboard } from "./components/pages/Dashboard";
import { ReportsPage } from "./components/pages/ReportsPage";
import { FormulariosPOST } from "./components/pages/FormulariosPOSTPage";
import "./index.css";
import "./App.css";

function App() {
  const [currentPage, setCurrentPage] = useState<
    "dashboard" | "reports" | "forms"
  >("dashboard");

  return (
    <div>
      {/* Botones de navegación principal */}
      <nav
        style={{
          padding: "1rem",
          backgroundColor: "#1a1a1a",
          borderBottom: "1px solid #444",
        }}
      >
        <button
          onClick={() => setCurrentPage("dashboard")}
          className={`btn ${
            currentPage === "dashboard" ? "btn-primary" : "btn-outline-primary"
          }`}
          style={{ marginRight: "1rem" }}
        >
          Dashboard
        </button>
        <button
          onClick={() => setCurrentPage("reports")}
          className={`btn ${
            currentPage === "reports" ? "btn-primary" : "btn-outline-primary"
          }`}
          style={{ marginRight: "1rem" }}
        >
          Reportes
        </button>
        <button
          onClick={() => setCurrentPage("forms")}
          className={`btn ${
            currentPage === "forms" ? "btn-primary" : "btn-outline-primary"
          }`}
        >
          Agregar Datos
        </button>
      </nav>

      {/* Contenido según la página */}
      {currentPage === "dashboard" && <Dashboard />}
      {currentPage === "reports" && <ReportsPage />}
      {currentPage === "forms" && <FormulariosPOST />}
    </div>
  );
}

export default App;
