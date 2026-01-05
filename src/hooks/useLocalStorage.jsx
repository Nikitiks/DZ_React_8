import { useState } from "react";
import { useEffect,useRef } from "react";

 const useLocalStorage = (key,initValue,delay = 500) => {
    const [value,setValue]=useState(()=>{
        try{
            const storageValue = localStorage.getItem(key);
            return JSON.parse(storageValue) || initValue;
        }
        catch(err){
            console.log(`Error get localStorage value: ${err}`);
            return initValue;
        }
    });

    const valueRef = useRef(value);
    useEffect(()=>{
        valueRef.current = value;
    }, [value]);

    const timeoutRef = useRef();

    useEffect(()=>{
        if(timeoutRef.current){
            clearTimeout(timeoutRef.current);
        }

        timeoutRef.current = setTimeout(()=>{
            try{
                localStorage.setItem(key, JSON.stringify(value));

            }
            catch(err){
                console.log(`Error set localStorage value: ${err}`);

            }
        },delay);

        return () =>{
            if(timeoutRef.current){
                clearTimeout(timeoutRef.current);
            }
        }
    },[key,value,delay]);

    return[value, setValue];
}

export default useLocalStorage;