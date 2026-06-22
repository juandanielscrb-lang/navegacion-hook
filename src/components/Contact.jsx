import imagenContacto from "../assets/imagenContacto.jpg"

const Contact = () => {
  return (
    <div className="Contact">
      <h2>Este es el componente contacto</h2>

      <img src={imagenContacto} alt="imagen contacto" width="300"/>
    </div>
  )
}

export default Contact