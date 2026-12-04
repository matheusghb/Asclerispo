import { ArrowBigLeft, User } from "lucide-react";
import { useLoaderData } from "react-router-dom";
import { useState, useEffect } from "react";
import { withDatabase } from "../components/bancoService";
import { usuario } from "../context/AutenticacaoContext";

export default function Post() {

    const user = usuario()
    const post = useLoaderData();
    const [comm, setComm] = useState([])

    const [commtext, setCommText] = useState("")
    const [commenting, setCommenting] = useState(false)
    const [commStats, setCommStats] = useState("")

    useEffect(() => {
        async function buscarComentarios() {
            try {
                const dados = await withDatabase(async (db) => {
                    return await db.sql(`
                        SELECT
                        Comentario.*,
                        User.nome,
                        User.sobrenome,
                        User.admin
                        FROM Comentario
                        LEFT JOIN User ON Comentario.criaCom = User.id
                        WHERE postId = ${post.id}
                    `)
                })

            setComm(dados)
            } catch (error) {
                console.error("Erro ao buscar comentários: ",error)
            }
        }

        buscarComentarios()
    },[])

    async function sendComm() {

        if (commtext.trim() === "") {
            setCommStats("Preencha o comentário com valores válidos.")
            return
        }

        try {
            await withDatabase(async (db) => {
                await db.sql(`
                    INSERT INTO Comentario (postId, criaCom, comTexto)
                    VALUES (
                        ${post.id},
                        ${user.id},
                        "${commtext.trim()}"
                    )
                `)
            })
            setCommStats("Comentário enviado com sucesso.")
            window.location.reload()
        } catch (error) {
            console.error("Um erro ocorreu: ",error)
            setCommStats("Um erro ocorreu durante o envio do comentário.")
        }

    }

    function renderCommInput() {
        if (commenting) {
            return(
                <input type="text" placeholder="Comente aqui" onChange={(e)=>{setCommText(e.target.value)}} onKeyDown={(e)=>{if(e.key === "Enter"){sendComm()}}}></input>
            )
        }
    }

    function renderVerified() {

        if (post.admin) {
            return(
                <div id='verificado'>Verificado</div>
            )
        }

    }

    function renderInfo() {

        return(

            ["idade","atividade","imunidade"].map((value,index) => { 

                return(

                    <div key={index} className="infovalue"> 

                        <h1>{value}: </h1> 

                        <div className="blockarray">
                            {Array.from({length:5}, (_, newindex) => { 
                                
                                return( 
                                    <div className={ ( ( (post[value]) - newindex) > 0 ) ? "active" : "notactive"} key={newindex}></div>
                                )

                            })}
                        </div>

                    </div>
                )
            })
        )

    }

    return (
        <div className="display" id="post">
            <a href="/asclerispo" id="back"><ArrowBigLeft/></a>
            <div className="content">
                <div className="post">
                    <div className="title">
                        <User/> <u>{post.nome} {post.sobrenome}</u> fez {(post.tipo === "questao") ? "uma questão" : "um anúncio"}! {renderVerified()} 
                    </div>
                    <div className="posttext">
                        <h1 id="posttitle">
                            {post.titulo}
                        </h1>
                        <p id="posttext">
                            "{post.conteudo}"
                        </p>
                    </div>
                    <div className="tags">
                        {post.tags}
                    </div>
                </div>
                <div className="info">
                    {renderInfo()}
                </div>
            </div>
            {commStats && <p id="stats">{commStats}</p>}
            <div className="commdiv">
                <button id="commbutton" onClick={() => {setCommenting(!commenting)}}>Comentar</button>
                {renderCommInput()}                
            </div>
            <div className="commnumber">{comm.length} comentários</div>
            <div className="comms">
                {comm.map((comm,index) => {

                    function renderVerificado() {
                        if (comm.admin) {
                            return(<div id="verificado">Verificado</div>)
                        }
                    }

                    return(
                        <div className="comm" key={index}>
                            <div className="commtitle">
                                <User size={"35px"}/> {comm.nome} {comm.sobrenome} {renderVerificado()}
                            </div>
                            <div className="commtext">
                                {comm.comTexto}
                            </div>
                        </div>
                    )
                })}
            </div>
        </div>

    );
}
