import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { withDatabase } from '../components/bancoService';
import { usuario } from '../context/AutenticacaoContext';

export default function Criarpost() {
    const [titulo, setTitulo] = useState('');
    const [conteudo, setConteudo] = useState('');
    const [tipo, setTipo] = useState('questao');
    const [erro, setErro] = useState('');
    const [enviando, setEnviando] = useState(false);
    const [tags,setTags] = useState([])

    const user = usuario();
    const navigate = useNavigate();

    function admoption() {
        if (user.admin) {
            return(
                <div id='typediv'>
                    <label htmlFor="tipo">Tipo de publicação</label>

                    <select
                        id="tipo"
                        value={tipo}
                        onChange={(e) => setTipo(e.target.value)}
                    >
                        <option value="questao">Questão</option>
                        <option value="anuncio">Anúncio</option>
                    </select>
                </div>
            )
        }
    }

    async function publicar() {

        if (!user) {
            setErro('Você precisa estar logado para publicar.');
            return;
        }

        if (!titulo.trim() || !conteudo.trim()) {
            setErro('Preencha o título e o conteúdo.');
            return;
        }

        try {
            setEnviando(true);
            setErro('');

            await withDatabase(async (db) => {
                await db.sql`
                    INSERT INTO Post (titulo, conteudo, userId, tipo, tags)
                    VALUES (
                        ${titulo.trim()},
                        ${conteudo.trim()},
                        ${user.id},
                        ${tipo},
                        ${tags.join(" ")}
                    );
                `;
            });

            navigate('/asclerispo');

        } catch (error) {
            console.error('Erro ao criar publicação:', error);
            setErro('Não foi possível publicar. Tente novamente.');
        } finally {
            setEnviando(false);
        }
    }

    return (
        <div className='display' id='criarpost'>
            <div className="title">Criar Publicação {erro && <p id='aviso'>{erro}</p>} </div>
            <div className="inputs">
                <div className="values">

                    {admoption()}

                    <div>
                        <label htmlFor="titulo">Título</label>
                        <input
                            id="titulo"
                            type="text"
                            value={titulo}
                            onChange={(e) => setTitulo(e.target.value)}
                            placeholder="Digite o título da publicação..."
                        />
                    </div>

                    <div>
                        <label htmlFor="conteudo">Conteúdo</label>
                        <textarea
                            id="conteudo"
                            value={conteudo}
                            onChange={(e) => setConteudo(e.target.value)}
                            placeholder="Escreva sua publicação..."
                            rows={8}
                        />
                    </div>

                <button onClick={()=>{publicar()}} disabled={enviando}>
                    {enviando ? 'Publicando...' : 'Publicar'}
                </button>

                </div>
                <div className="tags">
                    <div className="tagtitle">Tags</div>
                    <div className="taginput">
                        <label htmlFor="tag">Separe com espaços</label>
                        <input type="text" placeholder='Ex: Tosse' onKeyDown={(e) => {
                            if (e.key === "Enter") {

                                const arrayfilter = []
                                
                                for (let i of ((e.target.value).trim()).split(" ")) {
                                    if (((tags.indexOf(i)) === -1) && (i != "")) {
                                        arrayfilter.push("#"+i)
                                    }
                                }

                                setTags(tags.concat(arrayfilter))
                                e.target.value = ""
                            }
                        }}/>
                    </div>
                    <div className="currenttags">
                        {tags.map((tag,index) => {
                            return(
                                <div className="tag" key={index} id={index} onClick={() => {setTags( tags.slice(0,index).concat(tags.slice(index+1)) )}}>{tag}</div>
                            )
                        })}
                    </div>
                    <button id='tagclear' onClick={()=>{setTags([])}}>Clear</button>
                </div>
            </div>

        </div>
    );
}
