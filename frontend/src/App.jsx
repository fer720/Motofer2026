import { Routes, Route } from 'react-router-dom'
import Inicio from './pages/Inicio'
import Motocicletas from './pages/Motocicletas'
import Repuestos from './pages/Repuestos'
import Servicios from './pages/Servicios'
import Contacto from './pages/Contacto'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Carrito from './components/Carrito'
import { CarritoProvider } from './context/CarritoContext'
import './App.css'

function App() {
  return (
    <CarritoProvider>
      <Navbar />
      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/motocicletas" element={<Motocicletas />} />
        <Route path="/repuestos" element={<Repuestos />} />
        <Route path="/servicios" element={<Servicios />} />
        <Route path="/contacto" element={<Contacto />} />
      </Routes>
      <Carrito />
      <Footer />
    </CarritoProvider>
  )
}

export default App
