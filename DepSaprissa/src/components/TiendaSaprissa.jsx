import React from 'react'
import '../styles/tienda.css'
import Camisa from "./img/casa.jpg"
import Camisa1 from "./img/visita.jpg"
import Camisa2 from "./img/bat.png"
import Jacket from "./img/jacket.png"
import entrena from "./img/entre.jpg"
import gorra from "./img/gorra.png"

function TiendaSapri () {
    return(
   <section className="tienda-seccion" id="tienda">
      {/* Contenedor con imagen de fondo */}
      <div className="tienda-banner">
        <div className="banner-overlay">
          <h2 className="tienda-titulo">TIENDA OFICIAL MORADA</h2>
          <p className="tienda-subtitulo">Lleva los colores del equipo del siglo</p>
        </div>
      </div>

      <div className="productos-lista">
        {/* Producto 2: Sudadera */}
        <div className="tarjeta-producto">
          <div className="imagen-espacio"><img src={Camisa2} alt='camisa Casa'></img></div>
          <h3>CAMISA GANADORA</h3>
          <p className="categoria">LA MEJOR CHEMA</p>
          <p className="precio">₡54,000</p>
          <button className="boton-comprar">Comprar</button>
        </div>
         {/* Producto 2: Sudadera */}
        <div className="tarjeta-producto">
          <div className="imagen-espacio"><img src={Jacket} alt='camisa Casa'></img></div>
          <h3>Sudadera Deportiva</h3>
          <p className="categoria">Sudaderas</p>
          <p className="precio">₡35,000</p>
          <button className="boton-comprar">Comprar</button>
        </div>

        
        {/* Producto 1: Camisa */}
        <div className="tarjeta-producto">
          <div className="imagen-espacio"><img src={Camisa} alt='camisa Casa'></img></div>
          <h3>Camiseta Oficial</h3>
          <p className="categoria">Camisa Casa</p>
          <p className="precio">₡45,000</p>
          <button className="boton-comprar">Comprar</button>
        </div>
 {/* Producto 3: Gorra */}
        <div className="tarjeta-producto">
          <div className="imagen-espacio"><img src={gorra} alt='Gorra Medford'></img></div>
          <h3>Gorra Exclusiva Medford</h3>
          <p className="categoria">Gorra</p>
          <p className="precio">₡15,000</p>
          <button className="boton-comprar">Comprar</button>
        </div>
       
        {/* Producto 3: Gorra */}
        <div className="tarjeta-producto">
          <div className="imagen-espacio"><img src={entrena} alt='camisa entrenamineto'></img></div>
          <h3>CAmisa Para entremaniento</h3>
          <p className="categoria">Camisa</p>
          <p className="precio">₡15,000</p>
          <button className="boton-comprar">Comprar</button>
        </div>
         <div className="tarjeta-producto">
          <div className="imagen-espacio"><img src={Camisa1} alt='Camisa Visita'></img></div>
          <h3>Camiseta Visita</h3>
          <p className="categoria">Camisa Visita</p>
          <p className="precio">₡45,000</p>
          <button className="boton-comprar">Comprar</button>
        </div>


       

      </div>
    </section>
  )
}

export default TiendaSapri