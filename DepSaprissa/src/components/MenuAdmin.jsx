import React from 'react'
import { Link, useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';
import logoS from "./img/S.jpg"
import '../styles/menu.css'

function Menu() {
    const navigate = useNavigate();

    const handleLogout = () => {
        Swal.fire({
            title: '¿Cerrar sesión?',
            text: "Saldrás del panel de administración",
            icon: 'question',
            showCancelButton: true,
            confirmButtonColor: '#610b24',
            cancelButtonColor: '#d33',
            confirmButtonText: 'Sí, salir',
            cancelButtonText: 'Cancelar'
        }).then((result) => {
            if (result.isConfirmed) {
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
                    <li><button onClick={handleLogout} className="btn-logout" style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer', font: 'inherit' }}>Cerrar Sesion</button></li>
                </ul>
            </nav>
        </div>
    )
}

export default Menu