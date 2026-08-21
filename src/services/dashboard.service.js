import { obtenerProductos } from "./product.service";
import { obtenerUsuarios } from "./user.service";


export async function obtenerEstadisticasDashboard(rol) {

    // -----------------------------------------
    // PRODUCTOS
    // -----------------------------------------

    const productos = await obtenerProductos();


    const estadisticas = {

        productos: productos.length,

        usuarios: null,

        usuariosActivos: null,

        usuariosInactivos: null

    };


    // -----------------------------------------
    // USUARIOS
    // Solo el administrador puede consultarlos
    // -----------------------------------------

    if (rol === "admin") {

        const usuarios = await obtenerUsuarios();


        estadisticas.usuarios =
            usuarios.length;


        estadisticas.usuariosActivos =
            usuarios.filter(
                usuario => usuario.activo
            ).length;


        estadisticas.usuariosInactivos =
            usuarios.filter(
                usuario => !usuario.activo
            ).length;

    }


    return estadisticas;

}