import { useNavigate } from "react-router-dom";

export default function NavMenu(){
    const navigate = useNavigate();

    return(
        <nav style={{display:'grid',gap:'20px',paddingTop:'40px'}}>
            <button onClick={()=>navigate('/profile/info')}>Личная информация</button>
            <button onClick={()=>navigate('/profile/security')}>Настройка безопастности</button>
            <button onClick={()=>navigate('/profile/notifications')}>Уведомления</button>
        </nav>
    )
}