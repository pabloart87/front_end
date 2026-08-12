import {
    signInWithEmailAndPassword,
    signOut
} from "firebase/auth";

import { auth } from "../config/firebase";
import { eliminarToken } from "../utils/token";
import { API_URL } from "../config/api";


export const login = async (email, password) => {

    const userCredential =
        await signInWithEmailAndPassword(
            auth,
            email,
            password
        );

    const token =
        await userCredential.user.getIdToken();

    return {
        token,
        user: userCredential.user
    };

};


export const obtenerUsuarioActual = async () => {

    const token =
        await auth.currentUser.getIdToken();

    const respuesta = await fetch(
        `${API_URL}/auth/me`,
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

    if (!respuesta.ok) {

        throw new Error(
            "No se pudo obtener el usuario actual"
        );

    }

    return await respuesta.json();

};


export const logout = async () => {

    await signOut(auth);

    eliminarToken();

};