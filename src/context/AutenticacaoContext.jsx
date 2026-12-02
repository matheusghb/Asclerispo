function usuario() {

    if (!(sessionStorage.getItem("nome"))) {
      return false
    }

    return {nome: (sessionStorage.getItem("nome")), sobrenome: (sessionStorage.getItem("sobrenome")), admin: ((sessionStorage.getItem("admin"))==="true") ? true : false}

  }

function loginfo(dadosUsuario) {

    if (!(typeof dadosUsuario === "object")) {
      console.error("Enviar dados em um objeto.")
      return
    }

    sessionStorage.setItem("nome",dadosUsuario.nome)
    sessionStorage.setItem("sobrenome",dadosUsuario.sobrenome)
    sessionStorage.setItem("admin",dadosUsuario.admin)

  }

function logout() {
    sessionStorage.clear()
}

export { logout, loginfo, usuario }