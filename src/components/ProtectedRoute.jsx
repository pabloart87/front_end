import { Navigate } from "react-router-dom";
import { obtenerToken } from "../utils/token";

function ProtectedRoute({ children }) {

    const token = obtenerToken();

    if (!token) {
        return <Navigate to="/" replace />;
    }

    return children;
}

export default ProtectedRoute;