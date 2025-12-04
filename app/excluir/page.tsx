"use client"

import { useSearchParams } from "next/navigation"

export default function excluirComputador(){
    const id = useSearchParams().get('id')

    async function excluir(){
        await fetch(`https://69320db011a8738467d1601b.mockapi.io/api/computadores/computador/${id}`,
            {
                method: "DELETE"
            }
        )
    }
    return(
        <div className="flex flex-col items-center mt-6 gap-4">
            <h1 className="text-[1.2rem] text-center">Confirmar exclusão?</h1>
            <button className="mt-2 px-4 py-2 rounded font-semibold bg-[#b3f6f6] hover:bg-[#9eecec]" 
            onClick={excluir}>Confirmar</button>
        </div>
    )
}