import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/archivo/wdth.css' // letra Archivo (con ancho y grosor variables)
import './index.css'
import App from './App.jsx'
import SinTresD from './SinTresD.jsx'

// ¿Este equipo puede dibujar 3D? Para ver la pantalla de respaldo a mano: ?sin3d=1
function puedeMostrar3D() {
  if (new URLSearchParams(location.search).has('sin3d')) return false
  try {
    return document.createElement('canvas').getContext('webgl2') !== null
  } catch {
    return false
  }
}

createRoot(document.getElementById('root')).render(
  <StrictMode>{puedeMostrar3D() ? <App /> : <SinTresD />}</StrictMode>,
)
