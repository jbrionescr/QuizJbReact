import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import ServiceUsuarios from '../services/ServiceUsuarios';
import Swal from 'sweetalert2';
import '../styles/login.css';

const RegistroForm = () => {
  const [nameUsuario, setNameUsuario] = useState("");
  const [contra, setContra] = useState("");
  const [nombre, setNombre] = useState("");
  const [telefono, setTelefono] = useState("");

  const [verPass, setVerPass] = useState(false);
  const navigate = useNavigate();

  const togglePassword = () => {
    setVerPass(!verPass);
  }

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!nombre || !telefono || !nameUsuario || !contra) {
      Swal.fire({
        title: 'Error',
        text: 'Todos los campos son obligatorios y no pueden estar vacíos 💜',
        icon: 'warning'
      });
      return;
    }

    if (contra.length < 6) {
      Swal.fire({
        title: 'Error',
        text: 'La contraseña debe tener al menos 6 caracteres 💜',
        icon: 'warning'
      });
      return;
    }

    const nuevoUsuario = {
      nombreUsu: nameUsuario,
      pass: contra,
      nombre: nombre,
      telefono: telefono,
      role: "Cliente"
    };

    try {
      await ServiceUsuarios.postUsuarios(nuevoUsuario);
      Swal.fire({
        title: '¡Éxito!',
        text: 'Registro exitoso. ¡Bienvenido a la familia morada!',
        icon: 'success'
      });
      navigate('/Login');
    } catch (error) {
      Swal.fire({
        title: 'Error',
        text: 'No se pudo realizar el registro',
        icon: 'error'
      });
    }
  };

  return (
    <div className="auth-card">
      <div className="auth-header">
        <h2>Unirse a la Familia</h2>
        <p>Crea tu cuenta de aficionado oficial</p>
      </div>
      <form onSubmit={handleSubmit}>
        <div className="input-group">
          <label>Nombre Completo</label>
          <input
            type="text"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
          />
        </div>

        <div className="input-group">
          <label>Teléfono</label>
          <input
            type="tel"
            value={telefono}
            onChange={(e) => setTelefono(e.target.value)}
          />
        </div>

        <div className="input-group">
          <label>Nombre de Usuario</label>
          <input
            type="text"
            value={nameUsuario}
            onChange={(e) => setNameUsuario(e.target.value)}
          />
        </div>

        <div className="input-group password-wrapper">
          <label>Contraseña</label>
          <div className="input-with-icon">
            <input
              type={verPass ? "text" : "password"}
              value={contra}
              onChange={(e) => setContra(e.target.value)}
            />
            <button
              type="button"
              className="btn-eye"
              onClick={togglePassword}
              tabIndex="-1"
            >
              {verPass ? '🙈' : '👁️'}
            </button>
          </div>
        </div>

        <button type="submit" className="btn-auth btn-registro">CREAR CUENTA</button>
      </form>
      <p className="auth-footer">
        ¿Ya eres miembro? <Link to="/Login">Inicia sesión</Link>
      </p>
    </div>
  );
};

export default RegistroForm;
