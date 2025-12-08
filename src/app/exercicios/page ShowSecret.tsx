"use client";
import { useState } from "react";


const Page = () => {
    const [showSecret, setShowSecret] = useState(false);

    const handleToggleSecret = () => {
        setShowSecret(!showSecret);
    }
    return (
        <div className="w-screen h-screen bg-gray-700 items-center justify-center flex flex-col">
            <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded" onClick={handleToggleSecret}>  {showSecret ? "Ocultar" : "Mostrar"}</button>
            <div>
                {showSecret && (
                    <div className="m-4 text-red-400">Segredo revelado!</div>
                )}
            </div>


        </div>

    );
}

export default Page;