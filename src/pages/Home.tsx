import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import travel from '../assets/travel.jpg';

function Home() {
  return (
    <main className="page">
      <Helmet>
        <title>TravelBol | Viajes y destinos turísticos</title>
        <meta
          name="description"
          content="Descubre destinos turísticos de Bolivia y el mundo con TravelBol. Encuentra paquetes, hospedaje y promociones para tus próximas vacaciones."
        />
      </Helmet>
      <h1>TravelBol</h1>
      <img
        src={travel}
        alt="Paisaje de destino turístico para descubrir con TravelBol"
        width={845}
        height={549}
        fetchPriority="high"
      />
      <p>Descubre destinos turísticos nacionales e internacionales.</p>
      <p>
        Nuestra agencia ofrece paquetes turísticos, hospedaje y asesoramiento
        para tus vacaciones.
      </p>
      <nav aria-label="Explorar TravelBol">
        <Link to="/destino">Ver destino destacado</Link>
        <Link to="/promociones">Ver promociones</Link>
      </nav>
    </main>
  );
}

export default Home;