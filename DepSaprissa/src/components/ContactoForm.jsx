
import React, { useState } from 'react';
import "../styles/contactoForm.css"

const ContactoForm = () => {
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    telefono: '',
    mensaje: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`¡Gracias ${formData.nombre}! Un representante del Monstruo te contactará pronto.`);
    setFormData({ nombre: '', email: '', telefono: '', mensaje: '' });
  };
  return (
     <form className="formulario-socio" onSubmit={handleSubmit}>
      <h2 className="form-titulo">Hazte Socio del Glorioso</h2>
      <p className="form-subtitulo">Únete a la familia más grande de Costa Rica</p>

      <div className="input-group">
        <label>Nombre Completo</label>
        <input 
          type="text" 
          name="nombre" 
          value={formData.nombre} 
          onChange={handleChange} 
          placeholder="Escribe tu nombre" 
          required 
        />
      </div>

      <div className="input-group">
        <label>Correo Electrónico</label>
        <input 
          type="email" 
          name="email" 
          value={formData.email} 
          onChange={handleChange} 
          placeholder="ejemplo@correo.com" 
          required 
        />
      </div>

      <div className="input-group">
        <label>Teléfono</label>
        <input 
          type="tel" 
          name="telefono" 
          value={formData.telefono} 
          onChange={handleChange} 
          placeholder="8888-8888" 
        />
      </div>

      <div className="input-group">
        <label>¿Por qué quieres ser socio?</label>
        <textarea 
          name="mensaje" 
          value={formData.mensaje} 
          onChange={handleChange} 
          rows="4"
        ></textarea>
      </div>

      <button type="submit" className="btn-enviar">ENVIAR SOLICITUD</button>
    </form>
  )
}

export default ContactoForm
