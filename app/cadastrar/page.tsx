"use client"

export default function novoComputador(){
    async function cadastrarComputador(){
        const marca = document.getElementById("marca") as HTMLInputElement
        const velocidade = document.getElementById("velocidade") as HTMLInputElement

        const computador = {
            marca: marca.value,
            velocidade: velocidade.value
        }

        await fetch(`https://69320db011a8738467d1601b.mockapi.io/api/computadores/computador`,
            {
                method: "POST",
                headers:{
                    "Content-type": "application/json"
                },
                body: JSON.stringify(computador)
            }
        )
    }
    return(
        <div className="flex flex-col items-center mt-6 gap-4">
            <br />
            <h1 className="text-[1.2rem] text-center">Cadastrar Computador</h1>

            <br />
            <input className="border border-gray-400 rounded px-3 py-2 w-64" type="text" id="marca" placeholder="Digite a marca" />
            <br />
            <input className="border border-gray-400 rounded px-3 py-2 w-64" type="text" id="velocidade" placeholder="Digite a velocidade do computador" />
            <br />

            <button className="mt-4 px-4 py-2 rounded font-semibold bg-[#b3f6f6] hover:bg-[#9eecec] cursor-pointer"
            onClick={cadastrarComputador}>Salvar</button>
        </div>
    )
}