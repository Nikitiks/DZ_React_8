import { useRef, useState } from "react"

export default function ProfileSecurity(){
    const [formSecurity,setFormSecurity]=useState(({
        password: '',
        email: ''
    }));

    const passwordInputRef=useRef(null);
    const emailInputRef=useRef(null);

    const handleNewPassword = ()=>{
        const inputValue = passwordInputRef.current?.value || '';
        const testPassword = /^[0-9A-Za-z]{8,}$/;

        if(testPassword.test(inputValue)){
            setFormSecurity(prev=>({
                ...prev,
                password: inputValue
            }));
            console.log('Пароль успешно обновлён:', inputValue);
            passwordInputRef.current.value = '';
        }
        else{
            console.log('Пароль должен содержать минимум 8 букв/цифр');
        }
    }

    const handleBackupEmail =()=>{
        const inputValue = emailInputRef.current?.value || '';
        if(inputValue){
            setFormSecurity(prev=>({
                ...prev,
                email: inputValue
            }));
            console.log('Резервная почта успешно установлена:', inputValue);
            emailInputRef.current.value = '';
        }else{
            console.log('Введите корректный email');
        }
    }

    return(
    <>
        <div>
            <h3>Смена пароля</h3>

            <input type="password" ref={passwordInputRef} placeholder="Новый пароль"/> <br />

            <button onClick={handleNewPassword}>Применить пароль</button>
        </div>
        <div>
            <h3>Безопасность аккаунта</h3>

            <input type="email" ref={emailInputRef}/> <br />
            <button onClick={handleBackupEmail}>Сохранить почту</button>
        </div>

        <div style={{ marginTop: '20px', padding: '10px', border: '1px solid #ccc' }}>
            <h4>Текущие настройки:</h4>
            <p>Пароль: {formSecurity.password ? 'Установлен' : 'Не задан'}</p>
            <p>Email: {formSecurity.email || 'Не задан'}</p>
        </div>
    </>
    )
}