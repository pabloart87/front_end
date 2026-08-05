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

export async function crearProducto(producto) {

    const respuesta = await fetch(`${URL}/create`, {

        method: "POST",

        headers: {

            "Content-Type": "application/json",

            Authorization: `Bearer ${obtenerToken()}`

        },

        body: JSON.stringify(producto)

    });

    return await respuesta.json();

}

export async function actualizarProducto(id, producto) {

    const respuesta = await fetch(`${URL}/${id}`, {

        method: "PUT",

        headers: {

            "Content-Type": "application/json",

            Authorization: `Bearer ${obtenerToken()}`

        },

        body: JSON.stringify(producto)

    });

    return await respuesta.json();

}

export async function eliminarProducto(id) {

    const respuesta = await fetch(`${URL}/${id}`, {

        method: "DELETE",

        headers: {
            Authorization: `Bearer ${obtenerToken()}`
        }

    });

    return await respuesta.json();

}