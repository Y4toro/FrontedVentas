export interface Promocion {
  codigoPromocion: string;
  nombrePromocion: string;
  descuento: number;
  descripcion: string;
  fechaInicio: string;
  fechaFin: string;
}

const URL =
  "https://ventas-production-06b1.up.railway.app/api/Promociones/Promocion";

export async function getPromociones(): Promise<Promocion[]> {
  try {
    const response = await fetch(URL);
    if (!response.ok) throw new Error(`Error ${response.status}`);
    return await response.json();
  } catch (error) {
    console.error("Error fetching promociones:", error);
    throw error;
  }
}
