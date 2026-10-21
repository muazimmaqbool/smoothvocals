import { Component } from 'react'
import { RouteErrorPage } from '../RouteErrorPage/RouteErrorPage'

// React uses a class boundary to catch rendering errors and show a recovery screen.
export class RouteErrorBoundary extends Component {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  render() {
    return this.state.failed ? <RouteErrorPage /> : this.props.children
  }
}
