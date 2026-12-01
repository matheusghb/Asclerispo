import { createContext, useContext, useState } from 'react'

const AutenticacaoContext = createContext(null)

export function AutenticacaoProvider({ children }) {

  function usuario() {
    return sessionStorage.getItem("user") | null
  }

  function login(dadosUsuario) {

    if (!(typeof dadosUsuario === "object")) {
      console.error("Enviar dados em um objeto.")
      return
    }

    for (const [nome, valor] of Object.entries(dadosUsuario)) {
      sessionStorage.setItem(nome,valor)
    }

  }

  function logout() {
    sessionStorage.removeItem("user")
  }

  return (
    <AutenticacaoContext.Provider value={{ usuario, login, logout }}>
      {children}
    </AutenticacaoContext.Provider>
  )
}

export function useAutenticacao() {
  return useContext(AutenticacaoContext)
}
