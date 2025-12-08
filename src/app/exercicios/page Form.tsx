"use client"

import { FormEvent } from "react";

const page=()=>{
    const handleSubmit=(event:FormEvent<HTMLFormElement>)=>{
        event.preventDefault();
        const form = event.currentTarget; // HTMLFormElement
        const formData = new FormData(form);
        const name = String(formData.get('name') ?? '');
        const email = String(formData.get('email') ?? '');
        console.log('Formulário enviado!', { name, email });
        alert(`Formulário enviado! Nome: ${name} — Email: ${email}`);
    }
    return (<>
    <form onSubmit={handleSubmit} className="flex flex-col gap-4 w-1/4 mx-auto mt-20">
        <input name="name" type="text" placeholder="Nome"/>
        <input name="email" type="email" placeholder="Email"/>
        <button type="submit">Enviar</button>   
    </form>
    </>)
}

export default page;