import React from 'react'
import Hijos from "./img/bbs.png"
import KW from "./img/kendall.png"
import AR from "./img/ArielR.png"
import MT from "./img/Maria.png"
import LJP from "./img/Paradela.jpg"
import { Link } from 'react-router-dom'
import '../styles/principal.css';

const Principal = () => {
  return (
    <div className="layout">

      
      <main className="main-content">
        {/* SECCIÓN HERO */}
        <section className="hero">
          <div className="hero-overlay">
            <h1>EL MONSTRUO MORADO</h1>
            <p>Bienvenido a la cuna del equipo más grande de Centroamérica.</p>
            <a href="/calendario" className="btn-calendario">VER CALENDARIO COMPLETO</a>
          </div>
        </section>

        {/* SECCIÓN DE DATOS RÁPIDOS */}
        <section className="stats-container">
          <div className="stat-card">
            <h2>40</h2>
            <p>Títulos Nacionales</p>
          </div>
          <div className="stat-card">
            <h2>3</h2>
            <p>CONCACAF</p>
          </div>
          <div className="stat-card">
            <h2>1935</h2>
            <p>Año de Fundación</p>
          </div>
        </section>

        {/* SECCIÓN DE INFORMACIÓN DETALLADA */}
        <section className="info-section">
          <div className="info-text">
            <h2>Cueva del Monstruo</h2>
            <p>
              El Estadio Ricardo Saprissa Aymá es mucho más que cemento; es el lugar donde 
              la historia se escribe con letras de oro. Con capacidad para más de 23,000 
              espectadores, es el estadio más temido del área.
            </p>
            <ul className="saprissa-list">
              <li>✅ Valores: Humildad, Disciplina y Ambición.</li>
              <li>✅ La mejor cantera del país.</li>
              <li>✅ Una afición que nunca abandona.</li>
            </ul>
          </div>
          <div className="info-image">
            <img src={Hijos} alt='Hijos'></img>
            <div className="image-placeholder">El hijos del Saprissa</div>
          </div>
        </section>
        {/* SECCIÓN DE PLANTILLA */}
<section className="plantilla">
  <h2 className="section-title">Figuras del Monstruo</h2>
  <div className="jugadores-grid">
    
    <div className="jugador-card">
      {/* <div className="jugador-img-placeholder">GK</div> */}
      <div className="jugador-img-placeholder"><img src={LJP} alt='Paradela'></img></div>
      <div className="jugador-info">
        <span className="dorsal">11</span>
        <h3>Luis J Paradela</h3>
        <p>Extremo</p>
      </div>
    </div>

    <div className="jugador-card">
      <div className="jugador-img-placeholder"><img src={KW} alt='Kendall Watson'></img></div>
      <div className="jugador-info">
        <span className="dorsal">4</span>
        <h3>Kendall Waston</h3>
        <p>Defensa Central</p>
      </div>
    </div>

    <div className="jugador-card">
      <div className="jugador-info-especial"><img src={MT} alt='Mariano'></img>
        <span className="dorsal">20</span>
        <h3>Mariano Torres</h3>
        <p>Mediocampista / Capitán</p>
      </div>
    </div>

    <div className="jugador-card">
      <div className="jugador-img-placeholder"><img src={AR} alt='Samurai'></img></div>
      <div className="jugador-info">
        <span className="dorsal">14</span>
        <h3>Ariel Rodríguez</h3>
        <p>Delantero</p>
      </div>
    </div>

  </div>
</section>
      </main>

     
    </div>
  )
}

export default Principal