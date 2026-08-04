import { obtenerToken } from "../utils/token";
import { API_URL } from "../config/api";

const URL = `${API_URL}/productos`;

export async function obtenerProductos() {

    const respuesta = await fetch(URL, {
        headers: {
            Authorization: `Bearer ${obtenerToken()}`
        }
    });

    return await respuesta.json();
}