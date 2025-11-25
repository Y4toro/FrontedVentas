import type { ClientePost, Cliente } from "../../types/Cliente";

const URL: string = "https://localhost:7035/api/Clientes";

/*
export function ClienteServicioPost(cliente:ClientePost){
    fetch(URL,{
        method:"POST",
        headers:{
            "Content-Type":"application/json    "
        },
        body:JSON.stringify(cliente)
    })
    .then((response)=>{
        if(!response.ok){
            throw new Error(`Error ${response.status}: ${response.statusText}`);
        }
        return response.json();
    })
    .then((data)=>{console.log("CLiente creado",data)})
    .catch((error)=>{
        console.error("Error al crear cliente:",error);
    })
}*/
export async function ClienteServicioPost(cliente: ClientePost): Promise<Cliente> {
    try {
        const response = await fetch(URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(cliente)
        });
        if(!response.ok){
            throw new Error(`Error ${response.status}: ${response.statusText}`);
        }
        const data=await response.json();
        return data;
    }
    catch (error) {
        console.error("Error al crear cliente:", error);
        throw error;
    }
}
/*export async function ClienteServicioPost(cliente: ClientePost): Promise<Cliente> {
  try {
    const response = await fetch(URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(cliente),
    });

    if (!response.ok) {
      throw new Error(`Error ${response.status}: ${response.statusText}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error al crear cliente:", error);
    throw error;
  }
}*/
