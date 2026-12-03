import Medic from "../assets/healthcare.jpg"
import { useState } from "react"
import { Eye, EyeClosed, GraphStar } from 'lucide-react'
import Banco, { useBanco } from '../components/banco'
import { useNavigate } from "react-router-dom"
function LoginContent() {

    const [alert, setalert] = useState("")
    const [email,setemail] = useState("")
    const { withDatabase } = useBanco();
    


        function renderfield() {
        return (<div>         
                <div id="login-fields">

                    <div className="field">
                            
                        <label htmlFor="email"> <div className="border"/> E-MAIL</label>
                        
                            <div className="inputdiv">
                                <input type="text" name="email" id="email" placeholder="email@gmail.com" onChange={(e) => {setemail(e.target.value)}} />
                            </div>
                        
                        </div>
                    
                    </div>
                
                        <div id="buttons">
                                <button id="send-button" onClick={() => {log()}}>ENVIAR</button>
                                <div id="minor-button">
                                    <a href="/cadastro">Criar conta</a>
                                    <a href="/">Login</a>
                                </div>
                        </div>
                        </div>
        )


    }

    function renderAlert() {
        if (!(alert === "")) {
            return (
                <div id="alert">{alert}</div>
            )
        }
    }

    async function log() {

        if (email.length == 0){
            setalert("E-mail inválido.");
        }

        const data = await withDatabase(async (db) => {
            const login = await db.sql(`SELECT * FROM User WHERE email = "${email}";`)
            return login[0]
        })

        if (!data) {
            return (
                setalert("E-mail não encontrado.")
            )
        }

        else {

            return (
                setalert("Um e-mail de recuperação foi enviado para " + email + ". (este aviso é falso)",
                                    <input id="codeInput">insira o código de 6 dígitos aqui</input>
                )

            )
        }


    }

    document.onkeydown = (e) => {if (e.key == "Enter") {log()}}

    return(

        <div className="display" id="login">
            <div id="quote">

                <div id="bigQuote">
                    <h1>Não morra se perguntando.</h1>
                    <div id="line"></div>
                    <img src={Medic} alt="" />
                </div>

                <div id="paragraph">
                    <p>Foco na verificação e conversação entre especialista e leigo, para seu conforto. <br/> Entre na comunidade e oferte até a menor das dúvidas.</p>
                </div>

                <GraphStar id="icon" size={50}/>

            </div>
            <div id="inputs-container">

                <div id="window">
                    
                    <div id="title" style={{letterSpacing: "0px"}}>
                        ESQUECI MINHA SENHA
                    </div>


                    {renderAlert()}
                    {renderfield()}
                </div>
            </div>
        </div>

    )
    }

export default function Login() {

    return (
        <Banco>
            <LoginContent></LoginContent>
        </Banco>        
    )

}