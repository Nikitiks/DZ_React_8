import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import { FormContext } from "../contexts/FormContext";

export default function FormStep3(){
const{formData,updateFormData} = useContext(FormContext);

const navigate = useNavigate();

const handleNext = () => {
    navigate('/summary');
  };

const handleBack = () => {
    navigate('/form/step2');
  };


return(
    <div style={{marginRight: 'auto', marginLeft: 'auto', width: '400px'}}>
        <h2>Шаг 3: Настройки игры</h2>

        <div>
            <label>Уровень сложности:</label>
            <select
            value={formData.difficulty || 'medium'}
            onChange={(e) => updateFormData({difficulty: e.target.value})}
            >
            <option value="easy">Лёгкий</option>
            <option value="medium">Средний</option>
            <option value="hard">Сложный</option>
            </select>
        </div>

        <div>
            <label>
            <input
                type="checkbox"
                checked={formData.notifications || false}
                onChange={(e) => updateFormData({notifications: e.target.checked})}
            />
            Включить уведомления
            </label>
        </div>
        <div>
            <label>Громкость звука: {formData.sound || 50}%</label>
            <input type="range" min={'0'} max={'100'} value={formData.sound || 50} onChange={(e) => updateFormData({sound: Number(e.target.value)})}/>
        </div>
        <div style={{ marginTop: '20px' }}>
            <button onClick={handleBack} style={{ marginRight: '10px' }}>
            Назад
            </button>
            <button onClick={handleNext}>Завершить регистрацию</button>
      </div>
    </div>
    )
}