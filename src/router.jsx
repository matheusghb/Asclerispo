import { createBrowserRouter } from "react-router-dom";
import Login from "./pages/Login"
import Cadastro from "./pages/Cadastro";
import Esqueci from "./pages/Esquecisenha";
import RotaPrivada from "./components/RotaPrivada";
import Header from "./components/header";
import Admin from "./pages/Admin";
import Userheader from "./components/userheader";
import Telainicial from "./pages/Telainicial";
import Logoff from "./pages/Logoff";
import Perfil from "./pages/Perfil";
import Criarpost from "./pages/Criarpost";
import { withDatabase } from "./components/bancoService";
import Post from "./pages/Post";

export const router = createBrowserRouter([
    {
        element: <Header />,
        children: [
            {
                index: true,
                element: <Login />,
            },
            {
                path: "/cadastro",
                element: <Cadastro />
            },
            {
                path: "/esqueci",
                element: <Esqueci />
            },
            {
                element: <RotaPrivada />,
                children: [
                    {
                        path: "/admin",
                        element: <Admin />
                    },
                    {
                        element: <Userheader />,
                        path: "/asclerispo",
                        children: [
                            {
                                index: true,
                                element: <Telainicial />
                            },
                            {
                                path: "perfil/:perfilId",
                                element: <Perfil />,
                                loader: async ({ params }) => {
                                    return withDatabase(async (db) => {
                                        const res = await db.sql(`SELECT * FROM User WHERE id = ${params.perfilId}`);
                                        if (res.length === 0) {
                                            throw new Response("Not found", { status: 404 })
                                        }
                                        return res[0]
                                    })
                                }
                            },
                            {
                                path: "post/:postId",
                                element: <Post />,

                                loader: async ({ params }) => {
                                    return withDatabase(async (db) => {
                                        const res = await db.sql`
                                         SELECT
                                           Post.*,
                                           User.nome,
                                           User.sobrenome,
                                           User.idade,
                                           User.atividade,
                                           User.imunidade,
                                           User.admin
                                         FROM Post
                                         LEFT JOIN User ON Post.userId = User.id
                                         WHERE Post.id = ${params.postId};
                                         `;

                                        if (res.length === 0) {
                                            throw new Response("Not found", { status: 404 });
                                        }

                                        return res[0];
                                    });
                                }

                            },
                            {
                                path: "criarpost",
                                element: <Criarpost />
                            },
                            {
                                path: "logoff",
                                element: <Logoff />
                            }
                        ]
                    }
                ]
            }
        ]
    },
])