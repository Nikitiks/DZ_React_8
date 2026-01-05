import { useNavigate } from "react-router-dom";

import { useContext } from "react";
import { FormContext } from "../contexts/FormContext";

export default function Home(){
    const {formData} = useContext(FormContext);

    const navigate = useNavigate();

    const isRegistred = (formData.name.trim() && formData.age);

    const handleForm =()=>{
        if(isRegistred)
            navigate('/summary');
        else    
            navigate('/form/step1');
    }
    return(<div style={{marginRight: 'auto', marginLeft: 'auto', width: '400px'}}>
        <h2>Добро пожаловать</h2>
        <button onClick={handleForm}>Регистрация</button>
        <button disabled={!isRegistred} onClick={handleForm}>Вход</button>
    </div>)
}