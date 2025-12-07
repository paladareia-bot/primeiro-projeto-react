

type Props={
    nota:number;
}

const page = ({nota}:Props) => {
    nota=4;
    const rating = "😎".repeat(nota) + "😞".repeat(5-nota);


    return (
        <div className="w-screen h-screen flex flex-col justify-center items-center 
        text-white bg-gradient-to-r from-sky-500 to-indigo-500">
            <div className="text-6xl">Rating: {rating}</div>
        </div>
    )
}

export default page;