import { BrowserRouter, Routes, Route } from "react-router-dom";

import ProtectedRoute from "../components/ProtectedRoute";

import MainLayout from "../layouts/MainLayout";

import Login from "../pages/Login";
import Dashboard from "../pages/Dashboard";
import Products from "../pages/Products";
import Users from "../pages/Users";
import Auditoria from "../pages/Auditoria";


function AppRouter() {

    return (

        <BrowserRouter>

            <Routes>

                {/* LOGIN */}

                <Route
                    path="/"
                    element={<Login />}
                />


                {/* ZONA PROTEGIDA */}

                <Route
                    element={
                        <ProtectedRoute>
                            <MainLayout />
                        </ProtectedRoute>
                    }
                >

                    <Route
                        path="/dashboard"
                        element={<Dashboard />}
                    />


                    <Route
                        path="/productos"
                        element={<Products />}
                    />


                    <Route
                        path="/usuarios"
                        element={<Users />}
                    />
                    
                    <Route
                        path="/auditoria"
                        element={<Auditoria />}
                    />    

                </Route>

            </Routes>

        </BrowserRouter>

    );

}


export default AppRouter;