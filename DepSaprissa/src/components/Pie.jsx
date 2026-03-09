import React from 'react'
import {Link} from 'react-router-dom'
import {  FaYoutube, FaFacebook } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import '../styles/pie.css';

function Pie() {
   const anioActual = new Date().getFullYear();

  return (
    <footer className="footer-saprissa">
      <div className="footer-container">
        <div className="footer-info">
          <h3 className="footer-titulo">Deportivo Saprissa</h3>
          <p>El equipo más laureado de Costa Rica.</p>
        </div>

        <div className="footer-links">
          <h4>Club</h4>
          <ul>
            <li><Link to="/Historia">Historia</Link></li>
            <li><a href="#estadio">Estadio Ricardo Saprissa</a></li>
            <li><Link to="/Tienda">Tienda</Link></li>
          </ul>
        </div>

        <div className="footer-social">
          <h4>Síguenos</h4>
          <div className="redes-iconos">

            <span><a 
      href="https://www.facebook.com/Saprissaoficial/?locale=es_LA" target="_blank" 
      rel="noopener noreferrer" style={{ color: '#1877F2' }} // Estilos opcionales
    ><FaFacebook />

    </a></span> | <span> <a href="https://www.youtube.com/@SaprissaCanalOficial" target="_blank" rel="noopener noreferrer">
        <FaYoutube style={{ color: '#FF0000' }} />
      </a></span> | <span><a href="https://x.com/SaprissaOficial" target="_blank" rel="noopener noreferrer">
        <FaXTwitter style={{  color: '#000000' }} />
      </a></span>
          </div>
        </div>
      </div>
      
      <div className="footer-copyright">
        <p>&copy; {anioActual} - Una pasión para toda la vida.</p>
      </div>
    </footer>
  )
}

export default Pie