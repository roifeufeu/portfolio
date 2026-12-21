const links = [
  { label: "Accueil", href: "#accueil" },
  { label: "Projets", href: "#projets" },
  { label: "Compétences", href: "#competences" },
  { label: "À propos", href: "#apropos" },
  { label: "Contact", href: "#contact" },
];

function Navbar() {
  return (
    <nav className="flex w-fit items-center gap-2 rounded-full border border-white/20 bg-surface px-3 py-2">
      {links.map((link, index) => (
        <a
          key={link.href}
          href={link.href}
          className={`rounded-full px-4 py-2 text-sm transition-colors duration-200 ${
            index === 0
              ? "bg-primary font-medium text-background"
              : "text-text-main hover:bg-white/10"
          }`}
        >
          {link.label}
        </a>
      ))}
    </nav>
  );
}

export default Navbar;
