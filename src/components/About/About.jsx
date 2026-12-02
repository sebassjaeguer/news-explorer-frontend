import authorImage from "../../images/about-author.webp";
import "./About.css";

function About() {
  return (
    <section className="about">
      <img
        className="about__image"
        src={authorImage}
        alt="Persona sentada sobre el césped"
        loading="lazy"
        decoding="async"
      />

      <div className="about__content">
        <h2 className="about__title">
          Sobre mí
        </h2>

        <p className="about__description">
          Soy Sebastián Medina y desarrollé News Explorer como proyecto
          final de mi formación en desarrollo web con TripleTen.
          En este proyecto trabajé con JavaScript, React, HTML y CSS
          para crear una aplicación adaptable a diferentes dispositivos.
        </p>

        <p className="about__description">
          También desarrollé el backend con Node.js, Express y MongoDB.
          Integré la búsqueda de noticias, la autenticación de usuarios
          y el guardado de artículos, y publiqué la aplicación en
          Google Cloud con HTTPS.
        </p>
      </div>
    </section>
  );
}

export default About;