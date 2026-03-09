import React from 'react';
import Menu from '../components/Menu';
import Pie from '../components/Pie';
import RegistroForm from '../components/RegistroForm';

const Registrarse = () => (
  <div className="page-container">
    <Menu />
    <main className="auth-main">
      <RegistroForm />
    </main>
    <Pie />
  </div>
)

export default Registrarse;
