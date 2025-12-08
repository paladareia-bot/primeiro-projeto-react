"use client"
import { StudentTable } from "../components/StudentTable";
import { students } from "../data/students";

const page = () => {

    const handleClick= ()=>{
        console.log("Botão clicado!");
        alert("Botão clicado!");
    }

    return (
        <div className="container mx-auto ">
            <div className="w-screen h-screen bg-gray-700 items-center justify-center flex">
                <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded" onClick={handleClick} >Acionar Evento</button>
            </div>

        </div>
    )
}

export default page;