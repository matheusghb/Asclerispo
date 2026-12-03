import { Outlet, useNavigate } from "react-router-dom"
import { Search } from "lucide-react"

function Userheader() {

    const navigate = useNavigate()

    return(
        <div id="sitecontent">
            <div id="userheader">

                <div id="buttonarray">
                    <button onClick={()=> {navigate("")}}>Home</button>
                    <button onClick={()=> {
                    
                        const id = sessionStorage.getItem("id")
                        navigate("perfil/"+id)
                        
                    }}>Perfil</button>
                    <button onClick={()=>{navigate("criarpost")}}>Criar post</button>
                    <button onClick={()=>{navigate("logoff")}}>Logoff</button>
                </div>
                <div id="search">
                    <input type="text" placeholder="Pesquise por tags" />
                    <Search/>
                </div>
            </div>

            <Outlet/>
        </div>
    )

}

export default Userheader