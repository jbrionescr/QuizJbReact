import React from 'react';
import '../styles/historia.css'

const historyData = [
  { year: "1935", title: "Fundación de Saprissa", date: "16/7/1935", description: "Un grupo de niños, de la mano de Beto Fernández, funda el Saprissa FC en una zapatería en el barrio Los Ángeles." },
  { year: "1949", title: "Debuta en Primera División", date: "21/8/1949", description: "Victoria 3-1 ante el Club Sport La Libertad. Manolo Rodríguez anota el primer gol morado en la máxima categoría." },
  { year: "1952", title: "Campeón Invicto", date: "1/5/1952", description: "Saprissa logra su primer campeonato nacional de Primera División sin ver la derrota." },
  { year: "1959", title: "La Gira Mundial", date: "29/3/1959", description: "Primer equipo de fútbol en realizar una expedición de 74 días alrededor del mundo." },
  { year: "1972", title: "Inauguración de 'La Cueva'", date: "27/8/1972", description: "Se inaugura el Estadio Ricardo Saprissa Aymá con un empate 1-1 ante el Comunicaciones de Guatemala." },
  { year: "1977", title: "El Hexacampeonato", date: "1/6/1977", description: "Saprissa impone una marca histórica al obtener seis títulos de forma consecutiva." },
  { year: "2005", title: "3er Lugar en Mundial de Clubes", date: "18/12/2005", description: "Hito histórico en Japón tras ganar la Copa de Campeones de la CONCACAF." },
  { year: "2009", title: "Equipo del Siglo", date: "29/10/2009", description: "La IFFHS nombra al Saprissa como el mejor equipo del siglo XX en la CONCACAF." },
  { year: "2024", title: "El Título 40 y Tetracampeonato", date: "26/5/2024", description: "Se convierte en el equipo más ganador de Centroamérica al alcanzar su estrella 40." },
]

const HistoriaSapri = () => {
  return (
    <div className="saprissa-history-container">
      <div className="history-wrapper">
        <header className="history-header">
          <h1>Nuestra Historia</h1>
          <p>La trayectoria del club más grande de la región</p>
        </header>

        <div className="timeline">
          {historyData.map((item, index) => (
            <div key={index} className="timeline-item">
              <div className="history-card">
                <span className="year-badge">{item.year}</span>
                <h3>{item.title}</h3>
                <span className="history-date">{item.date}</span>
                <p className="history-description">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
export default HistoriaSapri
