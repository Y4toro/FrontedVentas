import { useEffect, useState } from "react";


export function GetDataComponent(){
    const [formData,setFormData]=useState([]);
    useEffect(()=>{
        fetch(url)
        .then((res)=>res.json())
        .then((data)=>{setFormData(data)})
    },[]);
    return formData;
};

const url="https://localhost:7035/api/Clientes";
//en este caso para consumir un get
export function useFetch(url:string){
    const [data,setData]=useState([]);
    useEffect(()=>{
        fetch(url)
        .then((res)=>res.json())
        .then((data)=>{setData(data)})
    },[]);
    return data;
}