
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { withDatabase } from '../components/bancoService';
import { usuario } from '../context/AutenticacaoContext';

export default function Criarpost() {
    const [titulo, setTitulo] = useState('');
    const [conteudo, setConteudo] = useState('');
    const [erro, setErro] = useState('');
    const [enviando, setEnviando] = useState(false);

    const navigate = useNavigate();

    async function publicar() {
        const user = usuario();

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
                    INSERT INTO Post (titulo, conteudo, userId)
                    VALUES (
                        ${titulo.trim()},
                        ${conteudo.trim()},
                        ${user.id}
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
        <main>
            <h1>Criar publicação</h1>

            {erro && <p>{erro}</p>}

            <div>
                <label htmlFor="titulo">Título</label>
                <input
                    id="titulo"
                    type="text"
                    value={titulo}
                    onChange={(e) => setTitulo(e.target.value)}
                    placeholder="Digite o título da publicação"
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

            <button onClick={publicar} disabled={enviando}>
                {enviando ? 'Publicando...' : 'Publicar'}
            </button>
        </main>
    );
}
