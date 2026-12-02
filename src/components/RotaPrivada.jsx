import { Navigate } from 'react-router-dom'
import {usuario} from '../context/AutenticacaoContext'

function RotaPrivada({ children, restrito = false }) {
  const user = usuario()

  if (!user) {
    return <Navigate to="/" replace />
  }

  if (restrito && !(restrito && user.admin)) {
    return <Navigate to="/" replace />
  }

  return children
}

export default RotaPrivada
