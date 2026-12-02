import { GraphStar } from 'lucide-react'
import { Outlet } from 'react-router-dom'
import Banco from './banco'

function Header() {

    return(

        <Banco>
            <div className="header">
                <h1>Asclerispo</h1>
                <GraphStar></GraphStar>
            </div>    
            <Outlet/>             
        </Banco>

    )

}

export default Header