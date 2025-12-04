import { RESPONSE_LIMIT_DEFAULT } from "next/dist/server/api-utils"

export default async function listarComputadores(){
    const response = await fetch("https://69320db011a8738467d1601b.mockapi.io/api/computadores/computador")

    const computadores = await response.json()

    const rows = []

    for(const computador of computadores){
        rows.push(
            <tr key = "{computador.id}">
                <td className="px-4 py-2 mx-2">{computador.id}</td>
                <td className="px-4 py-2 mx-2">{computador.marca}</td>
                <td className="px-4 py-2 mx-2">{computador.velocidade}</td>
                <a className="mt-2 px-4 py-2 rounded font-semibold bg-[#b3f6f6] hover:bg-[#9eecec]" 
                href={`/excluir/?id=${computador.id}`}>Excluir</a>
            </tr>
        )
    }

    return (
        <div>
            <br />
            <h1 className="text-[1.2rem] text-center">Lista de Computadores</h1>
            <br />

            <div className="flex justify-center">
                <table className="text-center border-separate border-spacing-y-2 " border={3}>
                    <thead>
                        <tr className="bg-[#f8efbd] rounded-lg">
                            <th className="px-4 py-2">Id</th>
                            <th className="px-4 py-2">Marca</th>
                            <th className="px-4 py-2">Velocidade</th>
                        </tr>
                    </thead>
                    <tbody>
                        {rows}
                    </tbody>
                </table>
            </div>
        </div>
    )
}