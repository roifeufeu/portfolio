const links = [
  { label: "Accueil", href: "#accueil" },
  { label: "Projets", href: "#projets" },
  { label: "Compétences", href: "#competences" },
  { label: "À propos", href: "#apropos" },
  { label: "Contact", href: "#contact" },
];

function Navbar() {
  return (
    <nav
      aria-label="Navigation principale"
      className="flex w-fit max-w-full items-center gap-0 rounded-full border border-white/20 bg-surface p-1 sm:gap-2 sm:p-2"
    >
      {links.map((link, index) => (
        <a
          key={link.href}
          href={link.href}
          className={`whitespace-nowrap rounded-full px-2 py-2 text-[10px] transition-colors duration-200 sm:px-4 sm:text-sm ${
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
