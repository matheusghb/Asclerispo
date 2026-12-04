import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import GrandeTitulo from "../components/grandetitulo"
import { useBanco } from '../components/banco'
import { Eye, EyeClosed } from 'lucide-react'

export default function Cadastro() {

    const [nome, setNome] = useState('')
    const [sobrenome, setSobrenome] = useState('')
    const [biografia, setBiografia] = useState('')

    const [admin,setAdmin] = useState(false)

    const [email, setEmail] = useState('')
    const [senha, setSenha] = useState('')
    const [confirmar, setConfirmar] = useState('')
    
    const [idade, setIdade] = useState(0)
    const [atividade, setAtividade] = useState(0)
    const [imunidade, setImunidade] = useState(0)

    const [erros,setErros] = useState([])

    const [showPassword, setShowPassword] = useState(false)
    const [showConfirm, setShowConfirm] = useState(false)

    const { withDatabase } = useBanco()

    document.onkeydown = (e) => {
        if (e.key == "Enter") {
            checklog()
        }
    }

    async function checklog() {

        const erros = []

        if (!nome || !email || !senha || !confirmar) {
            erros.push("Preencha todos os campos obrigatórios.")
        }

        if (senha !== confirmar) {
            erros.push("Campo senha e confirmar senha não coencidem.")
        }

        const isUsed = await withDatabase( async (db) => {
            const account = await db.sql(`SELECT id FROM User WHERE email == "${email}"`)
            return account
        })

        console.log(isUsed.length > 0)

        if (isUsed.length > 0) {
            erros.push("O E-mail inserido já existe no banco.")
        }

        setErros(erros)

        if (erros.length == 0) {
            await withDatabase( async (db) => {
                await db.sql(`INSERT INTO User (email, senha, nome, sobrenome, biografia, idade, atividade, imunidade, admin) VALUES ("${email}","${senha}","${nome}","${sobrenome}","${biografia}",${idade},${atividade},${imunidade},${admin})`)
            })

            useNavigate("/")

        }
    }

    function renderErros(erroarray) {
        if (erroarray.length > 0) {
            return(
                <div id="alerta">
                    {erroarray.map((value,index)=>{return(<p key={index}>{value}</p>)})}
                </div>
            )
        }
    }

    return (
        <div className="display" id="cadastro">

            <div id="cadastro-container">
                <GrandeTitulo>
                    Cadastro
                </GrandeTitulo>

                {renderErros(erros)}

                <div className="inputgrid">

                    <div className="field">
                        <label htmlFor="email">E-mail *</label>
                        <input type="email" name="email" id="email" placeholder='Ex: email@gmail.com' onChange={(e)=>{setEmail(e.target.value)}} required/>
                    </div>

                    <div className="field">
                        <label htmlFor="senha">Senha * <button onClick={()=> {setShowPassword(!showPassword)}}>{(showPassword) ? <Eye/> : <EyeClosed/>}</button></label>
                        <input type={(!showPassword) ? "password" : "text"} name="senha" id="senha" placeholder='Ex: S3nh4F0rt3' required onChange={(e)=>{setSenha(e.target.value)}}/>
                    </div>

                    <div className="field">
                        <label htmlFor="confirmar">Confirmar senha * <button onClick={()=> {setShowConfirm(!showConfirm)}}>{(showConfirm) ? <Eye/> : <EyeClosed/>}</button></label>
                        <input type={(!showConfirm) ? "password" : "text"} name="confirmar" id="confirmar" placeholder='Reescreva aqui o que escreveu acima.' onChange={(e)=>{setConfirmar(e.target.value)}}/>
                    </div>

                    <hr />

                    <div className="field">
                        <label htmlFor="nome">Nome *</label>
                        <input type="text" placeholder="Ex: Marcelo" name="nome" maxLength={100} id="nome" onChange={(e)=>{setNome(e.target.value)}}/>
                    </div>

                    <div className="field">
                        <label htmlFor="sobrenome">Sobrenome </label>
                        <input type="text" placeholder="Ex: Silva" maxLength={100} name="sobrenome" id="sobrenome" onChange={(e)=>{setSobrenome(e.target.value)}}/>
                    </div>

                    <div className="field">
                        <label htmlFor="biografia">biografia </label>
                        <input type="text" name="biografia" placeholder='Descreva sua condição atual brevemente.' id="biografia" onChange={(e)=>{setBiografia(e.target.value)}} />
                    </div>

                    <div id="sliders">
                        <div id="slidertitle">
                            <h1>Tabela informativos</h1>
                            <p><i>Todos estarão disponíveis no seu perfil.</i></p>
                        </div>
                        <hr />
                        <div className="slider">
                            <label htmlFor="idade">Idade: {["N/A","<10 anos","11-18 anos","19-30 anos","31-50 anos","+51 anos"][idade]}</label>
                            <input type="range" name="idade" id="idade" step={1} min={0} max={5} onChange={(e)=>{setIdade(e.target.value)}}/>
                        </div>
                        <div className="slider">
                            <label htmlFor="atividade">Atividade: {["N/A","Deficiente(a)","Sedentário(a)","Moderato","Saudável","Admirável"][atividade]}</label>
                            <input type="range" name="atividade" id="atividade" step="1" min={0} max={5} onChange={(e)=>{setAtividade(e.target.value)}}/>
                        </div>
                        <div className="slider">
                            <label htmlFor="imunidade">Imunidade: {["N/A","Fragilizada","Fraca","Mediana","Resistente","Forte"][imunidade]}</label>
                            <input type="range" name="imunidade" id="imunidade" step="1" min={0} max={5} onChange={(e)=>{setImunidade(e.target.value)}}/>
                        </div>
                    </div>

                    <button onClick={()=>{checklog()}}>ENVIAR</button>

                </div>
            </div>

        </div>
    )
}
