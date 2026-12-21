import { GraduationCap, MapPin, Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";

function Hero() {
  return (
    <section
      id="accueil"
      className="mt-8 scroll-mt-24 rounded-xl border border-white/20 p-5 sm:p-8"
    >
      <p className="mb-4 text-primary">Développeur web & mobile</p>

      <h1 className="text-3xl font-bold uppercase sm:text-4xl lg:text-6xl">
        Jorick Bolivar
      </h1>

      <div className="mt-6 border-t border-white/20" />

      <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2">
        {/* Colonne gauche */}
        <div>
          <p className="max-w-md text-base leading-relaxed sm:text-lg">
            Étudiant en informatique à l'Université des Antilles, orienté vers
            le développement d'applications web et mobiles.
          </p>

          <div className="mt-4 flex flex-wrap gap-3">
            <a
              href="#projets"
              className="rounded-lg bg-primary px-5 py-2 text-background font-medium transition-colors hover:bg-primary/80"
            >
              Mes projets
            </a>

            <a
              href="/cv.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border border-white/30 px-5 py-2 transition-colors hover:bg-white/10"
            >
              Mon CV
            </a>
          </div>
        </div>

        {/* Colonne droite */}
        <div className="space-y-4 md:border-l md:border-white/20 md:pl-8">
          <div className="flex items-center gap-3">
            <GraduationCap size={22} />
            <span>L3 informatique</span>
          </div>

          <div className="flex items-center gap-3">
            <MapPin size={22} />
            <span>Guadeloupe</span>
          </div>

          <div className="flex items-center gap-5">
            <a href="https://github.com/" aria-label="GitHub">
              <FaGithub size={22} />
            </a>
            <a href="https://www.linkedin.com/" aria-label="LinkedIn">
              <FaLinkedin size={22} />
            </a>
            <a href="mailto:ton-email@example.com" aria-label="Email">
              <Mail size={22} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
