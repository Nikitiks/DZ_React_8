import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import { FormContext } from "../contexts/FormContext";

export default function FormStep2(){
    const{formData,updateFormData} = useContext(FormContext);

    const avatars = [
        "https://tse1.mm.bing.net/th/id/OIP.rJF5rju8RUqWm7kKdm-5_wHaHa?rs=1&pid=ImgDetMain&o=7&rm=3",
        "https://tse1.mm.bing.net/th/id/OIP.NUfMAgIUB2mII9coDuZcQwHaHa?pid=ImgDet&w=189&h=189&c=7&dpr=1.3&o=7&rm=3",
        "https://tse4.mm.bing.net/th/id/OIP.PzcHfGLZz-SORrGVsjL34gHaHa?rs=1&pid=ImgDetMain&o=7&rm=3",
        "https://vjoy.cc/wp-content/uploads/2020/10/kartinki-na-avatarku-dlya-parnej-i-muzhchin-7.jpg"
    ];

    const navigate = useNavigate();

    const handleNext = () => {
        navigate('/form/step3');
    };

    const handleBack = () => {
        navigate('/form/step1');
    };
    return(
        <div style={{marginRight: 'auto', marginLeft: 'auto', width: '400px'}}>
            <h2>Шаг 2: Выбор аватара</h2>
            <div>
            <select onChange={(e)=>updateFormData({avatar: e.target.value})}>
                {avatars.map((a,i) => <option key={a} value={a}>аватар {i+1}</option>)}
            </select>
            <img style={{border:'1px solid', width:'200px',height:"200px"}} src={formData.avatar}/>
            </div>
            <div style={{ marginTop: '20px' }}>
                <button onClick={handleBack} style={{ marginRight: '10px' }}>
                Назад
                </button>
                <button onClick={handleNext}
                disabled={!formData.avatar}>Шаг 3</button>
            </div>
        </div>

    )
}