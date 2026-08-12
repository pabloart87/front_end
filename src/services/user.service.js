import { obtenerToken } from "../utils/token";
import { API_URL } from "../config/api";

const URL = `${API_URL}/usuarios`;

export async function obtenerUsuarios() {

    const respuesta = await fetch(URL, {
        headers: {
            Authorization: `Bearer ${obtenerToken()}`
        }
    });

    return await respuesta.json();
}

export async function crearUsuario(usuario) {

    const respuesta = await fetch(URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${obtenerToken()}`
        },
        body: JSON.stringify(usuario)
    });

    return await respuesta.json();
}

export async function actualizarUsuario(id, usuario) {

    const respuesta = await fetch(`${URL}/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${obtenerToken()}`
        },
        body: JSON.stringify(usuario)
    });

    return await respuesta.json();
}

export async function eliminarUsuario(uid) {

    const respuesta = await fetch(`${URL}/${uid}`, {

        method: "DELETE",

        headers: {
            Authorization: `Bearer ${obtenerToken()}`
        }

    });

    return await respuesta.json();

}