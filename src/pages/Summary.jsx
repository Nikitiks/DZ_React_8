import { useContext } from "react";
import { FormContext } from "../contexts/FormContext";
import { useNavigate } from "react-router-dom";

export default function Summary(){
    const{formData} = useContext(FormContext);
    const navigate = useNavigate();
    const handleFormCorrect=()=>{
        const {name, age, avatar} = formData;
        const testName = /^\w+$/;
        const testAge = /^\d+$/;

        if(!testName.test(name) || !testAge.test(age) || !avatar){
            return false;
        }

        return true;
    }

    return(
        <>
        <button onClick={()=>navigate('/')}>На главную станицу</button>

        {handleFormCorrect() ? (
            <div style={{marginRight: 'auto', marginLeft: 'auto', width: '400px'}}>
                <h2>Профиль</h2>
                
                <b>Имя: {formData.name}</b><br />
                <b>Возвраст: {formData.age}</b><br />
                
                <img style={{width:'150px'}} src={formData.avatar} alt="avatar" />
                <p>Предпочтения: </p>
                <ul>
                    <li>Сложность: {formData.difficulty}</li>
                    <li>Сообщения: {formData.notifications ? "Отправляются" : "Не отправляются"}</li>
                    <li>Громкость звука: {formData.sound}%</li>
                </ul>
            </div>)
        : (<p style={{textAlign:"center"}}>Ошибка в веденной форме</p>)}
        </>
    )
}