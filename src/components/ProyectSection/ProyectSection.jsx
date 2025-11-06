import '../ProyectSection/ProyectSection.css';

function ProjectsSection() {
  return (
    <div className="proyects">
      <h1>Mis Proyectos</h1>
      <p>
        Una selección de proyectos que demuestran mis habilidades y experiencia
        en desarrollo frontend y diseño de interfaces
      </p>
      <div className="proyects-content">
        <div className="proyect-card">
          <a href="#">
            <img
              src="/proyect1.jpg"
              alt="proyect1"
              className="proyect-img"
            />
          </a>
          <h2>E-commerce Moderno</h2>
          <p>
            Plataforma de comercio electrónico con carrito de compras, pagos
            integrados y panelde administración.
          </p>
          <ul className="tags">
            <li>React</li>
            <li>TypeScript</li>
            <li>Stripe</li>
            <li>Tailwind CSS</li>
          </ul>
        </div>
        <div className="proyect-card">
          <div className="card-text">
            <img
              src="/proyect2.jpg"
              alt="Imagen del Proyecto 2"
              className="image-proyect"
            />
            <h2>App Móvil de Productividad</h2>
            <p>
              Aplicación de gestión de tareas con sincronización en tiempo real y
              notificaciones push.
            </p>
          </div>
          <ul className="tags">
            <li>React Native</li>
            <li>Firebase</li>
            <li>Redux</li>
            <li>Expo</li>
          </ul>
        </div>
        <div className="proyect-card">
          <div className="card-text">
            <img
              src="/proyect3.jpg"
              alt="Imagen del Proyecto 3"
              className="image-proyect"
            />
            <h2>Dashboard Analytics</h2>
            <p>
              Panel de control con visualización de datos, gráficos interactivos
              y reportes personalizables.
            </p>
          </div>
          <ul className="tags">
            <li>Next.js</li>
            <li>Chart.js</li>
            <li>PostgreSQL</li>
          </ul>
        </div>
        <div className="proyect-card">
          <div className="card-text">
            <img
              src="/proyect4.jpg"
              alt="Imagen del Proyecto 4"
              className="image-proyect"
            />
            <h2>Plataforma de E-learning</h2>
            <p>
              Sistema de gestión de cursos en línea con seguimiento del progreso
              del estudiante y evaluaciones.
            </p>
          </div>
          <ul className="tags">
            <li>Django</li>
            <li>Python</li>
            <li>SQLAlchemy</li>
            <li>Bootstrap</li>
          </ul>
        </div>
        <div className="proyect-card">
          <div className="card-text">
            <img
              src="/proyect5.jpg"
              alt="Imagen del Proyecto 5"
              className="image-proyect"
            />
            <h2>Blog Personal Responsivo</h2>
            <p>
              Blog moderno y adaptable a cualquier dispositivo, con sistema de
              comentarios y editor de Markdown.
            </p>
          </div>
          <ul className="tags">
            <li>Astro</li>
            <li>TypeScript</li>
            <li>Markdown</li>
            <li>CSS Modules</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default ProjectsSection;