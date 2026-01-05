import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "../pages/Home";
import FormStep1 from "../pages/FormStep1";
import FormStep2 from "../pages/FormStep2";
import FormStep3 from "../pages/FormStep3";
import Summary from "../pages/Summary";
import useRegistration from "../hooks/useRegistration";
import { FormContext } from "../contexts/FormContext";

export default function RegistrationForm(){
const [formData,updateFormData] = useRegistration();

return (
    <FormContext.Provider value={{formData,updateFormData}}>
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Home/>}/>
                <Route path="/form/step1" element={<FormStep1/>}/>
                <Route path="/form/step2" element={<FormStep2/>}/>
                <Route path="/form/step3" element={<FormStep3/>}/>
                <Route path="/summary" element={<Summary/>}/>
            </Routes>
        </BrowserRouter>
    </FormContext.Provider>
  )
}