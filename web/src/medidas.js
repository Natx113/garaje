// Medidas que usan varios archivos. Si cambias una aquí, cambia en todos.
export const ALTURA = 0.16 // alto de la plataforma
export const VISTA_INICIAL = [3.4, 1.6, 3.2] // desde dónde mira la cámara al inicio
export const CENTRO = [0, 0.7, 0] // hacia dónde mira
// En pantallas angostas (celular) la cámara se aleja más. "aspecto" es ancho entre alto.
export const alejar = (aspecto) => Math.max(1, 1.25 / aspecto) ** 0.7
// Mismo ancho que usa index.css para cambiar a la vista de celular
export const esCelular = (ancho) => ancho <= 760
// Capa del escenario. La cámara ve la capa 0 y esta; el reflejo de la plataforma solo ve la 0 (la moto)
export const CAPA_ESCENARIO = 1
