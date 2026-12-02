import { useLoaderData } from "react-router-dom"

export default function Perfil() {
    const perfil = useLoaderData()
    console.log(perfil)
    return (
        <div>Essa será a tela de perfil.</div>
    )
}