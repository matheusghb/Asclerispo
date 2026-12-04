import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { usuario } from '../context/AutenticacaoContext';
import { withDatabase } from '../components/bancoService';

export default function Perfil() {
    const [User, setUser] = useState(null)
    const [posts, setPosts] = useState([])
    const [carregandoPosts, setCarregandoPosts] = useState(true)
    const [erroPosts, setErroPosts] = useState('')

    useEffect(() => {
        function carregarUsuario() {
            setUser(usuario())
        }

        carregarUsuario()
    }, [])

    useEffect(() => {
        async function buscarUsuario() {
            if (!User?.id) return

            try {
                const resultado = await withDatabase(async (db) => {
                    const usuarios = await db.sql`SELECT * FROM User WHERE id = ${User.id};`
                    return usuarios[0]
                })

                if (resultado) setUser(resultado)
            } catch (error) {
                console.error('Erro ao buscar usuário no banco de dados:', error)
            }
        }

        buscarUsuario()
    }, [User?.id])

    useEffect(() => {
        async function buscarPosts() {
            if (!User?.id) {
                setCarregandoPosts(false)
                return
            }

            setCarregandoPosts(true)
            setErroPosts('')

            try {
                const resultado = await withDatabase(async (db) => {
                    return db.sql`
                        SELECT
                            Post.*,
                            (
                                SELECT COUNT(*)
                                FROM Comentario
                                WHERE Comentario.postId = Post.id
                            ) AS qntCom,
                            EXISTS (
                                SELECT 1
                                FROM Comentario
                                INNER JOIN User AS autorResposta
                                    ON autorResposta.id = Comentario.criaCom
                                WHERE Comentario.postId = Post.id
                                    AND autorResposta.admin = 1
                            ) AS respostaVerificada
                        FROM Post
                        WHERE Post.userId = ${User.id}
                        ORDER BY Post.id DESC;
                    `
                })

                setPosts(resultado)
            } catch (error) {
                console.error('Erro ao buscar posts do usuário:', error)
                setErroPosts('Não foi possível carregar suas publicações.')
            } finally {
                setCarregandoPosts(false)
            }
        }

        buscarPosts()
    }, [User?.id])


    function renderInfo() {
        return ["idade", "atividade", "imunidade"].map((value) => {
            const level = Math.max(0, Math.min(5, Number(User?.[value]) || 0))
            return ( 
                <div key={value} className="infovalue">
                    <h1>{value}: </h1> 
                    <div className="blockarray"> 
                      
                        {Array.from({ length: 5 }, (_, index) => (
                            <div key={index} className={index < level ? 'active' : 'notactive'} /> 
                        ))} 
                    </div> 
                </div> 
            ) 
        })
    } 


    return ( 
        <div className="display" id="Perfil">
            <div id="perfilBg">
            <div id="perfilContainer">
                <div id="perfilConteudo">
                <h1 id="nome">{[User?.nome," ",User?.sobrenome]}</h1>
                <div id="barra"></div>
                <div className="info">
                    {renderInfo()}
                </div>
                <p id="userBio">"{User?.biografia}"</p>
                </div>
            </div>
            </div>
            <div id="postsHeader">Meus posts</div>
            <div id="postsContainer">
                {carregandoPosts && <p>Carregando publicações...</p>}

                {erroPosts && <p>{erroPosts}</p>}

                {!carregandoPosts && !erroPosts && posts.length === 0 && (
                    <p>Nenhuma publicação encontrada.</p>
                )}

                {posts.map((post) => (
                    <Link
                        key={post.id}
                        to={`/asclerispo/post/${post.id}`}
                        className="userPostLink"
                        style={{ display: 'block', color: 'inherit', textDecoration: 'none' }}
                    >
                        <article className="userPosts">
                            <div className='postTCont'>
                                <div id="postTitle">{post.titulo}</div>
                            </div>
                            <div className="postInfo">
                                <div id="comVer">
                                    {post.respostaVerificada ? 'Resposta verificada' : ''}
                                </div>
                                <div id="qntCom">{post.qntCom} Respostas</div>
                                <div id="postLink">Ver publicação</div>
                            </div>
                        </article>
                    </Link>
                ))}
            </div>
        </div>
    )}
