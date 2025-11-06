import './header.css';

function Header() {
  return (
    <header>
      <nav className="nav-bar">
        <div className="nav-left">
          <a href="#">
            <img src="/logo.png" alt="Logo" className="logo" />
          </a>
          <a href="#">Andrés Rojas</a>
        </div>
        <div className="nav-right">
          <a href="./index.html" className="btn-nav">
            Inicio
          </a>
          <a href="./proyectos.html" className="btn-nav">
            Proyectos
          </a>
          <a href="#" className="menu">
            <img src="/icons8-menu-50.png" alt="Menu" />
          </a>
        </div>
      </nav>
    </header>
  );
}

export default Header;