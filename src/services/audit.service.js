import { obtenerToken } from "../utils/token";
import { API_URL } from "../config/api";

const URL = `${API_URL}/auditoria`;

export async function obtenerAuditoria() {

    const respuesta = await fetch(URL, {

        headers: {
            Authorization: `Bearer ${obtenerToken()}`
        }

    });

    if (!respuesta.ok) {

        const error = await respuesta.json().catch(() => ({}));

        throw new Error(
            error.message ||
            "Error obteniendo los registros de auditoría"
        );

    }

    return await respuesta.json();
}