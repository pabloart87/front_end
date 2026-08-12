import { obtenerToken } from "../utils/token";
import { API_URL } from "../config/api";

const URL = `${API_URL}/productos`;


// =====================================================
// OBTENER PRODUCTOS
// =====================================================

export async function obtenerProductos() {

    const respuesta = await fetch(URL, {

        headers: {
            Authorization: `Bearer ${obtenerToken()}`
        }

    });


    // Si el backend responde 401, 403, 500, etc.
    // lanzamos un error.

    if (!respuesta.ok) {

        const error = await respuesta.json().catch(() => ({}));

        throw new Error(
            error.message || "Error obteniendo los productos"
        );

    }


    return await respuesta.json();

}


// =====================================================
// CREAR PRODUCTO
// =====================================================

export async function crearProducto(producto) {

    const respuesta = await fetch(`${URL}/create`, {

        method: "POST",

        headers: {

            "Content-Type": "application/json",

            Authorization: `Bearer ${obtenerToken()}`

        },

        body: JSON.stringify(producto)

    });


    if (!respuesta.ok) {

        const error = await respuesta.json().catch(() => ({}));

        throw new Error(
            error.message || "Error creando el producto"
        );

    }


    return await respuesta.json();

}


// =====================================================
// ACTUALIZAR PRODUCTO
// =====================================================

export async function actualizarProducto(id, producto) {

    const respuesta = await fetch(`${URL}/${id}`, {

        method: "PUT",

        headers: {

            "Content-Type": "application/json",

            Authorization: `Bearer ${obtenerToken()}`

        },

        body: JSON.stringify(producto)

    });


    if (!respuesta.ok) {

        const error = await respuesta.json().catch(() => ({}));

        throw new Error(
            error.message || "Error actualizando el producto"
        );

    }


    return await respuesta.json();

}


// =====================================================
// ELIMINAR PRODUCTO
// =====================================================

export async function eliminarProducto(id) {

    const respuesta = await fetch(`${URL}/${id}`, {

        method: "DELETE",

        headers: {

            Authorization: `Bearer ${obtenerToken()}`
        }

    });


    if (!respuesta.ok) {

        const error = await respuesta.json().catch(() => ({}));

        throw new Error(
            error.message || "Error eliminando el producto"
        );

    }


    return await respuesta.json();

}