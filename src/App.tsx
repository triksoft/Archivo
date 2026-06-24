import { useRoutes } from 'react-router-dom'
import { routes } from './lib/routes'

function App() {
  return useRoutes(routes)
}

export default App
