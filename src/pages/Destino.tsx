import uyuni from '../assets/uyuni.jpg';
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";

function Destino() {
  return (
    <main className="page">
      <Helmet>
        <title>Salar de Uyuni | Destinos TravelBol</title>
        <meta
          name="description"
          content="Explora el Salar de Uyuni, el desierto de sal más grande del mundo, con transporte, hospedaje y guía turístico."
        />
      </Helmet>
      <h1>Salar de Uyuni</h1>
      <img
        src={uyuni}
        alt="Vista del Salar de Uyuni, Bolivia"
        width={360}
        height={140}
      />
      <p>
        El Salar de Uyuni es el desierto de sal más grande
        del mundo y uno de los principales atractivos
        turísticos de Bolivia.
      </p>

      <p>
        Durante la temporada de lluvias se produce
        un espectacular efecto espejo que atrae
        visitantes de todo el mundo.
      </p>

      <p>
        Incluye transporte, hospedaje y guía turístico.
      </p>

      <Link to="/">
        ← Volver al Inicio
      </Link>
    </main>
  );
}

export default Destino;