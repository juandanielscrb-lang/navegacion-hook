import { useNavigate } from "react-router-dom"

function Nav() {
  const navigate = useNavigate()

  const irContacto = () => {
    navigate('/contact')
  }

  return (
    <div className="nav">
      <h2>Soy el Nav</h2>

      <button onClick={irContacto}>
        Ir a contacto
      </button>
    </div>
  )
}

export default Nav