"use client";
import { useState } from "react";


const Page = () => {
    const [textInput, setTextInput] = useState("");


    return (
        <div className="w-screen h-screen bg-gray-700 items-center justify-center flex flex-col">
            <input
                type="text"
                onChange={e => setTextInput(e.target.value)}
                placeholder="Digite algo"
                className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
            />
            <p className="mt-5 text-white">{textInput}</p>
        </div>

    );
}

export default Page;