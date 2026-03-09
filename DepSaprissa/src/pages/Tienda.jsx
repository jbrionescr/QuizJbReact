import React from 'react'
import Menu from '../components/Menu'
import TiendaSaprissa from '../components/TiendaSaprissa'
import Pie from '../components/Pie'

function Tienda() {
  
  return (
<div className="page-container">
    <Menu />
    <TiendaSaprissa/>
    <Pie />
  </div>
  )
}

export default Tienda