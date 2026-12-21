function Navbar() {
  return (
    <nav className="flex w-fit items-center gap-8 rounded-full border border-white/20 bg-surface px-6 py-3">
      <a href="#accueil">Accueil</a>
      <a href="#projets">Projets</a>
      <a href="#competences">Compétences</a>
      <a href="#apropos">À propos</a>
      <a href="#contact">Contact</a>
    </nav>
  );
}

export default Navbar;
