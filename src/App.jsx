import 'bootstrap/dist/css/bootstrap.min.css'
import './App.css'
import { Container } from 'react-bootstrap'
import Izbornik from './components/Izbornik'
import { Route, Routes } from 'react-router-dom'
import { RouteNames } from './constants'
import KremePregled from './pages/kreme/KremePregled'
import KremaNova from './pages/kreme/KremaNova'
import KremaPromjena from './pages/kreme/KremaPromjena'
import Home from './pages/Home'

function App() {

  return (
    <Container>
      <Izbornik />
      <Routes>
        <Route path={RouteNames.HOME} element={<Home />} />
        <Route path={RouteNames.KREME} element={<KremePregled />} />
        <Route path={RouteNames.KREME_NOVA} element={<KremaNova />} />
        <Route path={RouteNames.KREME_PROMJENA} element={<KremaPromjena />} />
      </Routes>
      <hr />
      &copy; ZelCare | Ozren Zelic
    </Container>
  )
}

export default App
