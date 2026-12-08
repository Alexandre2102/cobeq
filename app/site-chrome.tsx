export const communicationContact = {
  name: "Alexandre Tanguay",
  role: "Responsable des communications",
  email: "tana2102@usherbrooke.ca",
} as const;

const navigation = [
  { href: "/#projet", label: "Projet" },
  { href: "/projets", label: "Journal" },
  { href: "/a-propos/", label: "À propos" },
  { href: "/#objectifs", label: "Objectifs" },
  { href: "/#udes", label: "UDS" },
  { href: "/#demarche", label: "Démarche" },
  { href: "/#equipe", label: "Équipe" },
  { href: "/#contribuer", label: "Contribuer" },
  { href: "/#megageniale", label: "Méga GÉNIALE" },
] as const;

const instagramUrl = "https://www.instagram.com/cobeq.ca/";
const facebookUrl = "https://www.facebook.com/profile.php?id=61596987197142";
type SitePage = "/" | "/projets" | "/a-propos/";

export function FacebookLink() {
  return (
    <a className="facebook-icon-link" href={facebookUrl} target="_blank" rel="noreferrer" aria-label="Facebook COBEQ">
      <img src="/brand/facebook.png" alt="" />
    </a>
  );
}

export function SiteHeader({ page }: { page: SitePage }) {
  const onHome = page === "/";
  const links = navigation.map(({ href, label }) => (
    <a
      key={href}
      href={onHome && href.startsWith("/#") ? href.slice(1) : href}
      aria-current={href === page ? "page" : undefined}
    >
      {label}
    </a>
  ));

  return (
    <header className="topbar" aria-label="Navigation principale">
      <div className="brand-cluster">
        <a className="brand-link" href={onHome ? "#accueil" : "/#accueil"} aria-label="Retour à l’accueil PMC COBEQ">
          <img src="/brand/nom.png" alt="COBEQ" className="brand-wordmark" />
          <span>PMC en génie</span>
        </a>
        <button className="language-toggle" type="button" data-language-toggle aria-label="Traduire le site en anglais" aria-pressed="false">
          <span className="language-choice language-choice-fr">FR</span>
          <span className="language-choice language-choice-en">EN</span>
        </button>
      </div>
      <nav className="nav-links" aria-label="Sections du site">
        {links}
        <a className="nav-instagram instagram-icon-link" href={instagramUrl} target="_blank" rel="noreferrer" aria-label="Instagram COBEQ">
          <img src="/brand/instagram-couleur.png" alt="" />
        </a>
      </nav>
      <details className="mobile-menu">
        <summary aria-label="Ouvrir le menu">
          <span></span>
          <span></span>
          <span></span>
        </summary>
        <nav className="mobile-nav" aria-label="Sections du site mobile">
          {links}
          <a className="mobile-nav-instagram instagram-icon-link" href={instagramUrl} target="_blank" rel="noreferrer" aria-label="Instagram COBEQ">
            <img src="/brand/instagram-couleur.png" alt="" />
          </a>
        </nav>
      </details>
    </header>
  );
}

export function SiteFooter({ onHome = false }: { onHome?: boolean }) {
  return (
    <>
      <footer className="site-footer">
        <img src="/brand/logo.png" alt="COBEQ" className="footer-logo" />
        <div>
          <strong>Projet majeur de conception COBEQ</strong>
          <p>Un module de cueillette robotisée de fraises, conçu par l’équipe COBEQ de la Promotion 69 de l’Université de Sherbrooke.</p>
        </div>
        <div className="footer-contact">
          <span>{communicationContact.role}</span>
          <a href={`mailto:${communicationContact.email}`}>{communicationContact.name} · {communicationContact.email}</a>
        </div>
        <div className="footer-links">
          <a className="footer-instagram instagram-icon-link" href={instagramUrl} target="_blank" rel="noreferrer" aria-label="Instagram COBEQ">
            <img src="/brand/instagram-couleur.png" alt="" />
          </a>
          <FacebookLink />
          <a href={onHome ? "#accueil" : "/#accueil"} aria-label={onHome ? "Retour en haut de page" : "Retour à l’accueil"}>
            {onHome ? "Haut de page" : "Accueil"}
          </a>
        </div>
      </footer>
      <script src="/i18n.js" defer></script>
    </>
  );
}
