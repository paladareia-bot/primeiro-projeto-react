"use client"
import { useState } from "react";

const Page = () => {
    const [cont, setCont] = useState(3);
    const handleAdd = () => {
        setCont(cont + 1);
    }

    return (
        <div className="w-screen h-screen bg-gray-700 items-center justify-center flex">
            <div>
                <div className="m-4 text-red-400">{cont} </div>
            </div>
            <br></br>
            <div>
                <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded" onClick={handleAdd}>  Add</button>
            </div>
        </div>
    )
}

export default Page;