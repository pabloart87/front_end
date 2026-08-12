import { Outlet } from "react-router-dom";
import Header from "../components/Header";
import { useInactivityLogout } from "../hooks/useInactivityLogout";


function MainLayout() {

    useInactivityLogout();


    return (

        <>

            <Header />

            <main
                style={{
                    padding: "24px"
                }}
            >

                <Outlet />

            </main>

        </>

    );

}


export default MainLayout;