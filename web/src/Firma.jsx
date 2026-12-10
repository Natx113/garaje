// El botón "Hecho por Edgar" de arriba y el panel que abre.
// Usa <dialog>, que ya trae lo difícil: se cierra con Esc y el teclado no se sale del panel.
import { useRef } from 'react'

const NOMBRE = 'Edgar'

// Enlaces públicos: los ve cualquiera que entre a la página.
const ENLACES = [
  { texto: 'GitHub', direccion: 'https://github.com/Natx113/' },
  { texto: 'WhatsApp', direccion: 'https://wa.me/524641556077' }, // 52 = México
]

const LOGROS = [
  'El taller 3D está construido con código, con React y Three.js.',
  'El modelo de la Kawasaki bajó de 25.6 MB a 3 MB para cargar rápido.',
  'Si el equipo va lento, la página baja la calidad sola.',
]

function Firma() {
  const panel = useRef(null)

  return (
    <>
      <button
        type="button"
        className="chico claro firma"
        aria-haspopup="dialog"
        onClick={() => panel.current.showModal()}
      >
        Hecho por {NOMBRE}
      </button>

      {/* Al tocar lo oscuro de afuera también se cierra */}
      <dialog
        ref={panel}
        id="firma"
        aria-labelledby="firma-nombre"
        onClick={(evento) => evento.target === panel.current && panel.current.close()}
      >
        <div className="contenido">
          <p className="chico">Hecho por</p>
          <h2 id="firma-nombre">{NOMBRE}</h2>
          <ul>
            {LOGROS.map((logro) => (
              <li key={logro}>{logro}</li>
            ))}
          </ul>
          {ENLACES.length > 0 && (
            <p className="enlaces">
              {ENLACES.map((enlace) => (
                <a key={enlace.direccion} href={enlace.direccion} target="_blank" rel="noreferrer">
                  {enlace.texto}
                </a>
              ))}
            </p>
          )}
          <button type="button" className="boton principal" onClick={() => panel.current.close()}>
            Cerrar
          </button>
        </div>
      </dialog>
    </>
  )
}

export default Firma
