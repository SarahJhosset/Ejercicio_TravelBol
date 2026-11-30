import promocion from '../assets/promocion.jpg';
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";

function Promociones() {
  return (
    <main className="page">
      <Helmet>
        <title>Promociones de viaje | TravelBol</title>
        <meta
          name="description"
          content="Conoce las promociones de temporada de TravelBol para Uyuni, Cusco, Río de Janeiro y Cartagena."
        />
      </Helmet>
      <h1>Promociones de Temporada</h1>
      <img
        src={promocion}
        alt="Promoción de temporada para viajar"
        width={1108}
        height={980}
      />
      <ul>

        <li>
          Uyuni 3 días y 2 noches
        </li>

        <li>
          Cusco y Machu Picchu
        </li>

        <li>
          Río de Janeiro
        </li>

        <li>
          Cartagena de Indias
        </li>

      </ul>

      <p>
        Promociones válidas hasta fin de mes.
      </p>

      <Link to="/">
        ← Volver al Inicio
      </Link>
    </main>
  );
}

export default Promociones;