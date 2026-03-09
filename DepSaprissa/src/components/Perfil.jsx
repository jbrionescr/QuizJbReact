import React, { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import '../styles/perfil.css';

const Perfil = () => {
    const [user, setUser] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        const storedUser = localStorage.getItem('user');
        if (!storedUser) {
            navigate('/Login');
        } else {
            setUser(JSON.parse(storedUser));
        }
    }, [navigate]);

    if (!user) return null;

    return (
        <div>
            <main className="profile-container" >
                <div className="profile-card" >
                    <h1>Mi Perfil Morado</h1>

                    <div className="profile-info" >
                        <div className="info-group">
                            <label>Nombre Completo:</label>
                            <span>{user.nombre || 'No especificado'}</span>
                        </div>

                        <div className="info-group">
                            <label>Teléfono:</label>
                            <span>{user.telefono || 'No especificado'}</span>
                        </div>

                        <div className="info-group">
                            <label>Nombre de Usuario:</label>
                            <span>{user.nombreUsu}</span>
                        </div>
                    </div>

                    <div className="profile-actions">
                        <Link to="/Tienda" className="btn-auth">
                            Ir a la Tienda
                        </Link>
                        <Link to="/Calendario" className="btn-auth">
                            Comprar Entradas
                        </Link>
                    </div>
                </div>
            </main>
            
        </div>
    );
};

export default Perfil;
