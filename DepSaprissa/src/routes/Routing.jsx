import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Inicio from '../pages/Inicio'
import Contacto from '../pages/Contacto'
import Login from '../pages/Login'
import Registrarse from '../pages/Registrarse'
import Tienda from '../pages/Tienda'
import Calendario from '../pages/Calendario'
import ViewAdmin from '../pages/ViewAdmin'
import MiPerfil from '../pages/MiPerfil'
import Historia from '../pages/Historia'

const Routing = () => {
  return (
    <Router>

      <Routes>

        <Route path='/Inicio' element={<Inicio />} />
        <Route path='/Contacto' element={<Contacto />} />
        <Route path="/Login" element={<Login />} />
        <Route path="/Registrarse" element={<Registrarse />} />
        <Route path='/Tienda' element={<Tienda />} />
        <Route path='/Calendario' element={<Calendario />} />
        <Route path="/VistaAdmin" element={<ViewAdmin />} />
        <Route path='/Perfil' element={<MiPerfil/>} />
        <Route path='/historia' element={<Historia/>} />

      </Routes>

    </Router>
  )
}

export default Routing



{/* <Route path='/' element={<Inicio/>} /> PREGUNTAR XQ SIRVE PARA QUE ABRA LA PANTALLA DE INICIO, PERO NO SIRVE PARA REDIRECCIONAR*/}