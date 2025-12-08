"use client";
import { useState } from "react";
import { Person } from "./type/Person";
import { Item } from "./type/Item";


const Page = () => {
    const [itens, setItem] = useState<Item[]>([
        { tarefa: "Estudar" },
        { tarefa: "Jogar" }
    ]);


    return (
        <div className="w-screen h-screen bg-gray-700 items-center justify-center flex flex-col">
<h1 className="py-5  text-[26px] font-bold text-white">To-Do List</h1>
            <div>
                <input
                    className="ml-5 bg-blue-200 hover:bg-blue-300 text-black font-bold py-2 px-4 rounded"
                    placeholder="O que você precisa fazer?"
                />
                <button className="ml-5 bg-white-300 text-white border-2 border-color-white p-1 rounded-s-lg hover:bg-blue-400 ">Adicionar</button>
            </div>
            <div className="mt-5 flex flex-col justify-items-start items-start">
                {itens.map((item, index) => (
                    <div key={index} className=" bg-gray-200 text-blue-500 m-2 p-2 rounded-lg w-80 flex justify-between justify-items-start items-start">
                        <span>{item.tarefa}</span>
                        <button className="bg-red-500 hover:bg-red-700 text-white font-bold py-1 px-2 rounded">Excluir</button>
                    </div>
                ))}

            </div>
        </div>

    );
}

export default Page;