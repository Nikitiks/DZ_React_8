
export default function ProfileNotifications(){
    return(
        <div style={{display:'grid', gap:'20px'}}>
            <h2>Настройка уведомлений</h2>
            <label>
                <input  type="checkbox"/> Присылать новости
            </label>
            <label>
                <input  type="checkbox"/> Присылать уведомление об новых сообщениях
            </label>
            <label>
                <input  type="checkbox"/> Присылать уведомление об приглошениях в друзья
            </label>
        </div>
    )
}