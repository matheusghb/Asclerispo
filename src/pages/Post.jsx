
import { useLoaderData, Link } from "react-router-dom";

export default function Post() {
    const post = useLoaderData();

    function nomeTipo(tipo) {
        switch (tipo) {
            case 'questao':
                return 'Questão';
            case 'anuncio':
                return 'Anúncio';
            case 'comentario':
            default:
                return 'Comentário';
        }
    }

    return (
        <main>
            <small>{nomeTipo(post.tipo)}</small>

            <h1>{post.titulo}</h1>

            <p>{post.conteudo}</p>

            <small>
                Publicado por: {post.nome || 'Usuário desconhecido'}
                {post.sobrenome ? ` ${post.sobrenome}` : ''}
            </small>

            <br />

            <Link to="/asclerispo">
                Voltar para a página inicial
            </Link>
        </main>
    );
}
