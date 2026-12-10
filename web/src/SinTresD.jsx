// Lo que se ve en equipos que no pueden dibujar 3D (sin WebGL), en vez de una página negra.
import { ENLACES, NOMBRE } from './contacto.js'

function SinTresD() {
  return (
    <main id="sin3d">
      <p className="chico">El Garaje</p>
      <h1>Tu equipo no puede mostrar el garaje en 3D</h1>
      <p>Prueba con otro navegador, otro celular o una computadora.</p>

      <p className="chico autor">Hecho por {NOMBRE}</p>
      <div className="enlaces">
        {ENLACES.map((enlace) => (
          <a
            key={enlace.direccion}
            className="boton principal"
            href={enlace.direccion}
            target="_blank"
            rel="noreferrer"
          >
            {enlace.texto}
          </a>
        ))}
      </div>
    </main>
  )
}

export default SinTresD
