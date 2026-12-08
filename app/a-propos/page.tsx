import type { Metadata } from "next";
import { SiteFooter, SiteHeader } from "../site-chrome";

const pageTitle = "À propos | COBEQ";
const description = "Découvrez la raison d’être, la vision, la mission, l’ambition et les valeurs de COBEQ, avec un mot du fondateur.";
const strawberryPhoto = "/culture/grappe-de-fraises.png";

export const metadata: Metadata = {
  title: pageTitle,
  description,
  alternates: { canonical: "/a-propos/" },
  openGraph: {
    title: pageTitle,
    description,
    url: "https://cobeq.ca/a-propos/",
    siteName: "COBEQ",
    locale: "fr_CA",
    alternateLocale: ["en_CA"],
    type: "website",
    images: [strawberryPhoto],
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description,
    images: [strawberryPhoto],
  },
};

const foundations = [
  ["Notre raison d'être", "Redonner à chacun la liberté de choisir à quoi consacrer son temps."],
  ["Notre vision", "Un avenir où chacun dispose du temps et des moyens nécessaires pour développer son potentiel, explorer ses passions et contribuer au monde à sa manière."],
  ["Notre mission", "Concevoir des systèmes robotiques intelligents et accessibles capables d'accomplir les tâches nécessaires, répétitives et contraignantes de notre société."],
  ["Notre ambition", "Bâtir la plus grande entreprise de robotique au Canada et en faire un environnement où les esprits les plus créatifs peuvent réaliser leurs idées les plus ambitieuses."],
] as const;

const values = [
  ["Liberté", "Donner à chacun le pouvoir de choisir ce qu'il souhaite accomplir."],
  ["Ingéniosité", "Rechercher des solutions élégantes aux problèmes complexes."],
  ["Utilité", "Chaque produit que nous créons doit justifier son existence."],
  ["Curiosité", "Accorder du temps à l'exploration et à l'expérimentation."],
  ["Excellence", "Concevoir des choses dont nous sommes profondément fiers."],
  ["Responsabilité", "Considérer les conséquences humaines et environnementales de nos inventions."],
] as const;

export default function AboutPage() {
  return (
    <div className="page-shell about-page">
      <SiteHeader page="/a-propos/" />
      <main>
        <section className="about-hero" aria-labelledby="about-title">
          <div className="about-container about-hero-content">
            <div className="about-hero-copy">
              <h1 id="about-title">À propos de l’entreprise que nous <em>voulons bâtir</em></h1>
              <ul className="about-keywords" role="list">
                <li>Liberté</li>
                <li>Ingéniosité</li>
                <li>Utilité</li>
              </ul>
            </div>
            <div className="about-hero-image">
              <img src={strawberryPhoto} width="1254" height="1254" alt="" fetchPriority="high" />
            </div>
          </div>
        </section>

        <div className="about-container about-foundations">
          {foundations.map(([title, summary]) => (
            <section key={title}>
              <h2>{title}</h2>
              <p>{summary}</p>
            </section>
          ))}
        </div>

        <section className="about-values" aria-labelledby="about-values-title">
          <div className="about-values-photo">
            <img src="/culture/onesime-fraises-hors-sol.jpeg" width="2048" height="1542" alt="" loading="lazy" />
          </div>
          <div className="about-container about-values-layout">
            <h2 id="about-values-title">Nos valeurs</h2>
            <table aria-labelledby="about-values-title">
              <thead>
                <tr>
                  <th scope="col">Valeur</th>
                  <th scope="col">Notre philosophie</th>
                </tr>
              </thead>
              <tbody>
                {values.map(([value, philosophy]) => (
                  <tr key={value}>
                    <th scope="row">{value}</th>
                    <td>{philosophy}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="about-manifesto" aria-labelledby="about-manifesto-title">
          <div className="about-container about-text-section">
            <div className="about-manifesto-aside">
              <h2 id="about-manifesto-title">Un mot du fondateur</h2>
              <img className="about-manifesto-flower" src="/culture/fleur-de-fraisier.png" width="1278" height="1230" alt="" loading="lazy" />
            </div>
            <div className="about-letter">
              <p className="about-manifesto-opening">Je crois que notre temps est la ressource la plus précieuse que nous possédons.</p>
              <p>Nous consacrons une partie considérable de notre existence à accomplir des tâches nécessaires au fonctionnement de notre société. Pourtant, chacun d'entre nous possède des passions, des ambitions, des idées et un potentiel qui méritent d'être explorés.</p>
              <p>Il y aura toujours des aliments à récolter, des marchandises à déplacer, des infrastructures à entretenir et des objets à fabriquer.</p>
              <p>Il y aura toujours des choses qui doivent être faites.</p>
              <p>Je crois que l'un des plus grands accomplissements de la technologie sera de nous donner davantage de liberté pour choisir ce que nous faisons de notre temps.</p>
              <p>C'est pourquoi nous réunissons des ingénieurs, des inventeurs et des créateurs passionnés autour de problèmes qui valent la peine d'être résolus.</p>
              <p>Nous concevons des machines capables d'accomplir ce qui doit être fait, pour que chacun puisse choisir ce qu'il souhaite accomplir.</p>
              <p>Nous voulons construire un avenir dans lequel chacun peut choisir les problèmes auxquels il souhaite consacrer sa vie.</p>
              <p className="about-manifesto-closing">{"Et on commence par la récolte des fraises\u202f!"}</p>
            </div>
          </div>
        </section>

        <div className="about-signature">
          <div className="about-container">
            <p lang="fr">Automatiser ce que nous devons faire pour avoir la liberté de choisir à quoi consacrer notre temps.</p>
            <p lang="en">Automate what we have to do, so we're free to choose how we spend our time.</p>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
