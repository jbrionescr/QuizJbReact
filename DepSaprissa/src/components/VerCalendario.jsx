import React from 'react'
import '../styles/calendario.css'
import Heredia from "./img/CSH.png"
import ADSC from "./img/SCarlos.png"
import S from "./img/sapri.webp"

const VerCalendario = () => {
  return (
    <section className="calendario-seccion" id="calendario">
      <div className="calendario-header">
        <h2>PRÓXIMOS ENCUENTROS</h2>
        <div className="linea-morada"></div>
      </div>

      <div className="contenedor-partidos">
        
        {/* FILA DE PARTIDO 1 */}
        <div className="fila-partido">
          <div className="col-fecha">
            <span className="n-dia">08</span>
            <span className="n-mes">MARZO</span>
          </div>

          <div className="col-encuentro">
            <div className="equipo-local">
              <span className="nombre-club">SAPRISSA</span>
              <img src={S} alt='camisa Casa'></img>
              
            </div>

            <div className="versus">VS</div>

            <div className="equipo-visita">
              <img src={Heredia} alt='Herediano'></img>
              <span className="nombre-club">HEREDIANO</span>
            </div>
          </div>

          <div className="col-detalles">
            <p className="torneo-txt">Jornada 12</p>
            <p className="hora-txt">17:00 - Estadio Ricardo Saprissa Ayma</p>
            <button className="btn-tickets">COMPRAR ENTRADAS</button>
          </div>
        </div>

        {/* FILA DE PARTIDO 2 */}
        <div className="fila-partido">
          <div className="col-fecha">
            <span className="n-dia">22</span>
            <span className="n-mes">MARZO</span>
          </div>

          <div className="col-encuentro">
            <div className="equipo-local">
              <span className="nombre-club">San Carlos</span>
              <img src={ADSC} alt='San Carlos'></img>
              
            </div>

            <div className="versus">VS</div>

            <div className="equipo-visita">
              <img src={S} alt='camisa Casa'></img>
              <span className="nombre-club">SAPRISSA</span>
            </div>
          </div>

          <div className="col-detalles">
            <p className="torneo-txt">Jornada 13</p>
            <p className="hora-txt">16:00 - Estadio Carlos Ugalde</p>
            <button className="btn-tickets inactivo">PROXIMAMENTE</button>
          </div>
        </div>

      </div>
    </section>
  );
};

export default VerCalendario