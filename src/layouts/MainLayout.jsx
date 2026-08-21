import { Outlet } from "react-router-dom";
import { Box, Container } from "@mui/material";

import Header from "../components/Header";
import { useInactivityLogout } from "../hooks/useInactivityLogout";


function MainLayout() {

    useInactivityLogout();


    return (

        <Box
            sx={{
                minHeight: "100vh",
                backgroundColor: "#f5f7fa"
            }}
        >

            <Header />


            <Box
                component="main"
                sx={{
                    py: 4
                }}
            >

                <Container
                    maxWidth="xl"
                >

                    <Outlet />

                </Container>

            </Box>

        </Box>

    );

}


export default MainLayout;