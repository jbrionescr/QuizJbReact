import React from 'react'
import Menu from '../components/Menu'
import Pie from '../components/Pie'
import ContactoForm from '../components/ContactoForm'

const Contacto = () => {
  return (
    <div style={{ backgroundColor: '#f8f9fa', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Menu />
      
      <main style={{ flex: '1', padding: '50px 20px' }}>
        <div style={{ textAlign: 'center', marginBottom: '30px' }}>
          <h1 style={{ color: '#610b24' }}>ATENCIÓN AL SOCIO</h1>
          <p>¿Tienes dudas? Déjanos tus datos y te llamaremos.</p>
        </div>

        <ContactoForm />
      </main>

      <Pie />
    </div>
  )
}

export default Contacto