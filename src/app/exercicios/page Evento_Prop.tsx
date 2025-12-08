"use client"
import { CustomButton } from "../components/CustomButtom";
import { StudentTable } from "../components/StudentTable";
import { students } from "../data/students";

const page = () => {

    const handleClick = () => {
        console.log("Botão 01 acionado!");
        alert("Botão 01 acionado!");
    }
    const handleClick2 = () => {
        console.log("Botão 02 acionado!");
        alert("Botão 02 acionado!");
    }

return (<>
        <div className="w-screen h-screen bg-gray-700 items-center justify-center flex">
            <CustomButton clickAction={handleClick} nameButtom="Click 01" />
            <CustomButton clickAction={handleClick2} nameButtom="Click 02" />
        </div>
    </>
    )
}

export default page;