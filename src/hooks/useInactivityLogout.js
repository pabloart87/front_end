import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { logout } from "../services/auth.service";

const TIEMPO_INACTIVIDAD =  15 * 60 * 1000; // 15 minutos

export function useInactivityLogout() {

    const navigate = useNavigate();

    const timerRef = useRef(null);
    const ultimoEventoRef = useRef(0);


    useEffect(() => {

        function reiniciarTemporizador() {

            const ahora = Date.now();

            // Evitamos reiniciar el temporizador cientos de veces
            // por segundo debido a mousemove.

            if (ahora - ultimoEventoRef.current < 1000) {
                return;
            }

            ultimoEventoRef.current = ahora;


            if (timerRef.current) {

                clearTimeout(timerRef.current);

            }


            timerRef.current = setTimeout(async () => {

                console.log(
                    "⏰ Sesión cerrada por inactividad"
                );

                try {

                    await logout();

                } catch (error) {

                    console.warn(
                        "⚠️ Firebase no pudo cerrar la persistencia local:",
                        error
                    );

                } finally {

                    // Volvemos a la pantalla de login.
                    // En nuestro router, el login está en "/".

                    navigate("/");

                }

            }, TIEMPO_INACTIVIDAD);

        }


        const eventos = [
            "mousemove",
            "mousedown",
            "keydown",
            "scroll",
            "touchstart"
        ];


        eventos.forEach((evento) => {

            window.addEventListener(
                evento,
                reiniciarTemporizador
            );

        });


        // Iniciamos el temporizador cuando
        // se monta el Layout.

        reiniciarTemporizador();


        return () => {

            eventos.forEach((evento) => {

                window.removeEventListener(
                    evento,
                    reiniciarTemporizador
                );

            });


            if (timerRef.current) {

                clearTimeout(timerRef.current);

            }

        };

    }, [navigate]);

}