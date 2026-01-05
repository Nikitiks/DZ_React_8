import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import { FormContext } from "../contexts/FormContext";

export default function FormStep1(){
    const{formData,updateFormData} = useContext(FormContext);

    const navigate = useNavigate();

    const handleNext=()=>{
        navigate('/form/step2');
    };


    return(
    <div style={{marginRight: 'auto', marginLeft: 'auto', width: '400px'}}>
        <h2>Шаг 1: Личные данные</h2>
        <input type="text" value={formData.name} onChange={(e) => updateFormData({name: e.target.value})} placeholder="Имя"/>
        <input type="number" min="1" max="120" value={formData.age} onChange={(e) => updateFormData({age:e.target.value ? Number(e.target.value) : ''})} placeholder="Возвраст"/>
        <button disabled={!formData.name?.trim() || !formData.age} style={{marginTop:'20px'}} onClick={handleNext}>Шаг 2</button>
    </div>
    )
}