import { Outlet } from "react-router-dom";
import NavMenu from "../pages/NavMenu";

export default function Profile(){
    return(
        <div style={{ display: "flex", height: "100vh" }}>
            <div style={{ width: "200px", textAlign: "center" }}>
                <NavMenu />
            </div>

            <div style={{ flex: 1, padding: "20px" }}>
                <Outlet />
            </div>
        </div>
    )
}