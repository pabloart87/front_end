export function puedeCrearProducto(rol) {
    return rol === "admin" || rol === "supervisor";
}

export function puedeEditarProducto(rol) {
    return rol === "admin" || rol === "supervisor";
}

export function puedeEliminarProducto(rol) {
    return rol === "admin";
}