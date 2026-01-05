import { useState } from "react"
import useLocalStorage from "./useLocalStorage";

const useRegistration = ()=>{
    const[formData,setFormData] = useLocalStorage('formData',{
        name: '',
        age: '',

        avatar: '',

        difficulty: 'medium',
        notification: false,
        sound: 50,
    });

    const updateFormData = (newData) =>{
        setFormData(prev=>({
            ...prev,
            ...newData
        }));

    };

    return[formData,updateFormData];
}

export default useRegistration;