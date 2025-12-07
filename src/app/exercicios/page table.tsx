import { StudentTable } from "../components/StudentTable";
import { students } from "../data/students";

const page = () => {
    
    return (
        <div className="container mx-auto ">
            <h1 className="text-5xl">Lista de Estudantes</h1>
          <StudentTable students={students}/>
        </div>
    ) 
}

export default page;