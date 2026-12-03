
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { withDatabase } from '../components/bancoService';

function Telainicial() {
  const [posts, setPosts] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');

  useEffect(() => {
    async function buscarPosts() {
      try {
        const dados = await withDatabase(async (db) => {
          return await db.sql`
            SELECT
              Post.*,
              User.nome,
              User.sobrenome
            FROM Post
            LEFT JOIN User ON Post.userId = User.id
            ORDER BY Post.id DESC;
          `;
        });

        setPosts(dados);
      } catch (error) {
        console.error('Erro ao buscar posts:', error);
        setErro('Não foi possível carregar as publicações.');
      } finally {
        setCarregando(false);
      }
    }

    buscarPosts();
  }, []);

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
      <h1>Publicações</h1>

      <Link to="/asclerispo/criarpost">
        Criar publicação
      </Link>

      {carregando && <p>Carregando publicações...</p>}

      {erro && <p>{erro}</p>}

      {!carregando && !erro && posts.length === 0 && (
        <p>Nenhuma publicação encontrada.</p>
      )}

      <section>
        {posts.map((post) => (
          <article key={post.id}>
            <small>{nomeTipo(post.tipo)}</small>

            <h2>{post.titulo}</h2>

            <p>{post.conteudo}</p>

            <small>
              Publicado por: {post.nome || 'Usuário desconhecido'}
              {post.sobrenome ? ` ${post.sobrenome}` : ''}
            </small>

            <Link to={`/asclerispo/post/${post.id}`}>
              Ver publicação
            </Link>
          </article>
        ))}
      </section>
    </main>
  );
}

export default Telainicial;
