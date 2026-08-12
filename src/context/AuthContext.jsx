import {
    createContext,
    useContext,
    useEffect,
    useState
} from "react";

import { onAuthStateChanged } from "firebase/auth";

import { auth } from "../config/firebase";

import { obtenerUsuarioActual } from "../services/auth.service";

const AuthContext = createContext();

export function AuthProvider({ children }) {

    const [usuario, setUsuario] = useState(null);

    const [cargando, setCargando] = useState(true);


    useEffect(() => {

        const cancelarSuscripcion = onAuthStateChanged(
            auth,
            async (usuarioFirebase) => {

                console.log(
                    "🔄 Cambio de usuario:",
                    usuarioFirebase?.email
                );


                if (!usuarioFirebase) {

                    setUsuario(null);

                    setCargando(false);

                    return;

                }


                try {

                    const datosUsuario =
                        await obtenerUsuarioActual();

                    setUsuario(datosUsuario);

                } catch (error) {

                    console.error(
                        "❌ Error obteniendo usuario actual:",
                        error
                    );

                    setUsuario(null);

                } finally {

                    setCargando(false);

                }

            }
        );


        return () => {

            cancelarSuscripcion();

        };

    }, []);


    return (

        <AuthContext.Provider
            value={{
                usuario,
                cargando
            }}
        >

            {children}

        </AuthContext.Provider>

    );

}


export function useAuth() {

    return useContext(AuthContext);

}