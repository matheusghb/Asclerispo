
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
              (
                SELECT COUNT(*)
                FROM Comentario
                WHERE Comentario.postId = Post.id
              ) AS qntCom,
              (
                SELECT Comentario.comTexto
                FROM Comentario
                INNER JOIN User AS autorResposta
                  ON autorResposta.id = Comentario.criaCom
                WHERE Comentario.postId = Post.id
                  AND autorResposta.admin = 1
                ORDER BY Comentario.id DESC
              ) AS comVerificado,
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

  return (
    <main id='telaInicial'>
      <h2>Publicações</h2>

      {carregando && <p>Carregando publicações...</p>}

      {erro && <p>{erro}</p>}

      {!carregando && !erro && posts.length === 0 && (
        <p>Nenhuma publicação encontrada.</p>
      )}

      <section>
        <div id="postHeader">
          <div id="as">
          <a class="choice">Recentes</a>
          <a class="choice">esta semana</a>
          <a class="choice">este mês</a>
          <a class="choice" id="userPosts">suas postagens</a>
          </div>
        {posts.map((post) => (
          <Link
            key={post.id}
            to={`/asclerispo/post/${post.id}`}
            className="postLink"
          >
          <article className="posts">

            <div id="titulo"> <h2>{post.nome} {post.sobrenome} perguntou "{post.titulo}"</h2></div>

            <div id="conteudo">"{post.conteudo}"</div>

            <div id="verCom">
              {post.comVerificado && (
                <p><b>verificado:</b> "{post.comVerificado}"</p>
              )}
            </div>
            <div id="info">
              <div id="qntCom">{post.qntCom} Respostas</div>
              <div id="tags">{post.tags}</div>
            </div>
          </article>
          </Link>
        ))}
        </div>
      </section>
    </main>
  );
}

export default Telainicial;
