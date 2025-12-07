import { SquareOne, SquareTwo } from '../components/Square';
import { Person } from '../components/Person';
import { Card } from '../components/Card';
import { peopleList } from '../data/PeopleList';

function Page() {
    var verdadeiro: boolean = true;
    const msg = "Verdadeiro!";
    const lista = peopleList.map((pessoa) => (
        <li key={pessoa.id}>
            {pessoa.nome} - {pessoa.profissao} - {pessoa.idade} anos
        </li>
    ));

    const chemist =peopleList.filter((pessoa) => pessoa.profissao === 'Quimico').map((pessoa) => (
        <li key={pessoa.id}>
            {pessoa.nome} - {pessoa.profissao} - {pessoa.idade} anos
        </li>
    ));
    return (
        <div>
            <h1>Welcome to the Home Page</h1>;
            <SquareOne></SquareOne>
            <SquareTwo></SquareTwo>
            <Person
                name="John Doe__"
                role="Software Engineer at XYZ Company"
                profissao="Engenheiro de Software"
            ></Person>

            <Card>
                ...Children</Card>
            <h1>
                Ternario: {verdadeiro ? 'TRUE ' : 'FALSE'} - {verdadeiro.toString()}
                <br />
                And: {verdadeiro && 'TRUE '}
                <br />
                Or: {!verdadeiro || msg}
            </h1>
            <br />
            <h2>Lista de Pessoas:</h2>
            <ul>
                {lista}
            </ul>

            <br />
            <h2>Chemist:</h2>
            <ul>
                {chemist}
            </ul>



        </div >
    )
}

export default Page;

