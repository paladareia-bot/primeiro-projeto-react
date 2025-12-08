"use client";
import { useState } from "react";
import { Person } from "../type/Person";


const Page = () => {
    const [person, setPerson] = useState<Person>({ nome: "", profissao: "", idade: 0, id: 0 });
    const clearFields = () => {
        setPerson({ nome: "", profissao: "", idade: 0, id: 0 });
    };


    return (
        <div className="w-screen h-screen bg-gray-700 items-center justify-center flex flex-col">
            <input
                onChange={e => setPerson({ ...person, nome: e.target.value })}
                type="text"
                placeholder="Nome"
                value={person.nome}
                className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
            />

            <input
                onChange={e => setPerson({ ...person, profissao: e.target.value })}
                type="text"
                placeholder="Profissão"
                value={person.profissao}
                className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded mt-5"
            />
            <p className="mt-5 text-white">Informações: {person.nome} - {person.profissao} </p>
            <button onClick={clearFields} >Limpar</button>
        </div>

    );
}

export default Page;