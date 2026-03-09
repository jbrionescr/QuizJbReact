import React from 'react';
import Menu from '../components/Menu';
import Pie from '../components/Pie';
import FormLogin from '../components/FormLogin';

const Login = () => (
  <div className="page-container">
    <Menu />
    <main className="auth-main">
      <FormLogin />
    </main>
    <Pie />
  </div>
);

export default Login