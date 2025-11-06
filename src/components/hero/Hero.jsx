import './hero.css';


function Hero() {
  return (
    <section className="hero">
      <div className="hero-imagen">
        <img src="/image_portfolio.jpg" alt="Perfil" />
      </div>
      <div className="hero-texto">
        <p>
          <strong>Hola, Soy Andrés Rojas Desarrollador Frontend</strong>
        </p>
        <p>
          Apasionado por crear experiencias digitales excepcionales.
          Especializado en React, TypeScript y diseño de interfaces modernas.
          Transformo ideas en productos digitales que impactan.
        </p>
        <div className="hero-iconos">
          <a href="#">
            <img src="/github.png" alt="GitHub" />
          </a>
          <a href="#">
            <img src="/ln.png" alt="LinkedIn" />
          </a>
        </div>
        <a href="./proyectos.html" className="btn-hero-proyectos">
          Ver mis proyectos
        </a>
      </div>
    </section>
  );
}

export default Hero;