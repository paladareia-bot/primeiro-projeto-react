
type Props = {
    name: string;
    role: string;
    profissao?: string;

}


const dataHoje = () => {
    const dia = new Date().toLocaleDateString();
    return dia;
}

export const Person = ({ name, role, profissao = "n/a" }: Props) => {
    const pessoa = {
        nome: "Maria Silva",
        idade: 30,
        profissao: "Desenvolvedora Web"
    }


    return <>
        <img src="https://img.cdndsgni.com/preview/10665323.jpg" alt="Person Image" className="w-40" />
        <h2>{name}</h2>
        <p>{role}</p>
        <h2> {dataHoje()}</h2>
        <h2>{pessoa.nome}</h2>
        <p>Profissão: {pessoa.profissao}</p>
        <p>Profissão: {profissao}</p>
        

    </>;

}