import { BrowserRouter, Routes, Route, Navigate} from "react-router-dom";
import Profile from "./Profile";
import ProfileInfo from "../pages/ProfileInfo";
import ProfileNotifications from "../pages/ProfileNotifications";
import ProfileSecurity from "../pages/ProfileSecurity";

export default function PersonalAccount(){

    return(
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Navigate to='/profile' replace/>}/>
                <Route path="/profile" element={<Profile/>}>
                    <Route index element={<ProfileInfo/>}/>

                    <Route path="info" element={<ProfileInfo/>}/>
                    <Route path="security" element={<ProfileSecurity/>}/>
                    <Route path="notifications" element={<ProfileNotifications/>}/>
                </Route>
            </Routes>
        </BrowserRouter>
    )
}