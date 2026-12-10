// Atrapa el error cuando una moto no se descarga.
// Sin esto, React quita toda la página y queda negra.
import { Component } from 'react'

class Atrapa extends Component {
  state = { fallo: false }

  static getDerivedStateFromError() {
    return { fallo: true }
  }

  componentDidCatch() {
    this.props.onFallo()
  }

  render() {
    return this.state.fallo ? null : this.props.children
  }
}

export default Atrapa
