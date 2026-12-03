
import { useLoaderData, Link } from "react-router-dom";

export default function Post() {
    const post = useLoaderData();

    return (
        <main>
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
