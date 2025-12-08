
type Props = {
    nameButtom: string;
    clickAction: () => void;
}

export const CustomButton = ({ nameButtom, clickAction }: Props) => {
    return (
        <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded" onClick={clickAction} >
            {nameButtom}
        </button>
    )
}