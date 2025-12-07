import { Student } from "../type/Student";

type Props = {
    students: Student[];
}
export const StudentTable = ({ students }: Props) => {
    return (
        <table className="w-full border border-gray-600 rounded-md overflow-hidden">
            <thead>
                <tr className="text-left border-b border-gray-600 bg-gray-800 text-white">
                    <th className="border border-gray-400 px-4 py-2">Nome</th>
                    <th className="border border-gray-400 px-4 py-2">Status</th>
                    <th className="border border-gray-400 px-4 py-2">grade1</th>
                    <th className="border border-gray-400 px-4 py-2">grade2</th>
                </tr>
            </thead>
            <tbody>
                {students.map((student) => (
                    <tr key={student.id} className="text-gray-800 bg-gray-400 border-b border-gray-300">
                        <td className="flex item-center p2">
                            <img src={student.avatar} alt={student.name} className="w-10 h-10 rounded-full mr-3" />
                            <div>
                                <div className="font-bold">{student.name}</div>
                                <div >{student.email}</div>

                            </div>
                        </td>
                        <td  >
                            {student.active ? <div className="px-3 py-1 inline-block rounded-md border border-green-600 bg-green-600 text-white   "> Ativo </div>:
                            <div className="px-2 py-1 inline-block rounded-md border border-red-600 bg-red-600 text-white   "> Desativado </div>
                             }
                            </td>
                        <td >{student.grade1}</td>
                        <td >{student.grade2}</td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
};