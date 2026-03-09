import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';
import logoS from "./img/S.jpg"
import '../styles/menu.css'

function Menu() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const loggedUser = localStorage.getItem('user');
    if (loggedUser) {
      setUser(JSON.parse(loggedUser));
    }
  }, []);

  const handleLogout = () => {
    Swal.fire({
      title: '¿Cerrar sesión?',
      text: "Se cerrará tu sesión actual",
      icon: 'question',
      showCancelButton: true,
      confirmButtonColor: '#610b24',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Sí, salir',
      cancelButtonText: 'Cancelar'
    }).then((result) => {
      if (result.isConfirmed) {
        localStorage.removeItem('user');
        setUser(null);
        Swal.fire({
          title: 'Sesión cerrada',
          text: 'Has salido del sistema',
          icon: 'success',
          timer: 1500,
          showConfirmButton: false
        }).then(() => {
          navigate('/Login');
        });
      }
    });
  };

  return (
    <div>
      <nav className="menu">
        <img src={logoS} alt='Logo Saprissa'></img>
        <ul className="menulinks">
          <li><Link to="/Inicio">Inicio</Link></li>
          <li><Link to="/Contacto">Contactenos</Link></li>
          {user ? (
            <>
              <li><Link to="/Perfil">Mi Perfil</Link></li>
              {user.role === 'admin' && <li><Link to="/VistaAdmin">Panel Admin</Link></li>}
              <li><button onClick={handleLogout} className="btn-logout-nav">Cerrar Sesión</button></li>
            </>
          ) : (
            <>
              <li><Link to="/Login">Iniciar Sesion</Link></li>
              <li><Link to="/Registrarse">Registrarse</Link></li>
            </>
          )}
        </ul>
      </nav>
    </div>
  )
}

export default Menu
