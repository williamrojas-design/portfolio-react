import './footer.css'; 


function Footer() {
  return (
    <footer className="ftr">
      <div className="perfil-ftr">
        <a href="#">
          <img src="/logo_inv.png" alt="Logo" className="logo" />
        </a>
        <p>Andrés Rojas</p>
      </div>

      <p>
        <strong>¿Tienes un proyecto en mente?</strong>
        Estoy siempre interesado en nuevos proyrectos y oportunidades.
        ¡Conectemos y hablemos sobre tu próxima idea!
      </p>
    </footer>
  );
}

export default Footer;