import type { Cliente } from "../../types/Cliente";

const URL = "https://ventas-production-06b1.up.railway.app/api/Clientes";

export async function getClientes(): Promise<Cliente[]> {
  try {
    const response = await fetch(URL);
    if (!response.ok) throw new Error(`Error ${response.status}`);
    return await response.json();
  } catch (error) {
    console.error("Error fetching clientes:", error);
    throw error;
  }
}
