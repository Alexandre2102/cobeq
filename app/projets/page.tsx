import type { Metadata } from "next";

import { SiteFooter, SiteHeader } from "../site-chrome";

const journalDescription = "Le journal de COBEQ présente les bourses CEWIL et GénieD Desjardins, qui soutiennent le développement de son module robotisé de récolte de fraises hors sol.";
const grants = [
  { title: "Bourse CEWIL", amount: "4 000 $", poster: "/journal/bourse-cewil.png" },
  { title: "Bourse GénieD Desjardins", amount: "1 000 $", poster: "/journal/bourse-genied-desjardins.png" },
] as const;

export const metadata: Metadata = {
  title: "Projets et accomplissements | COBEQ",
  description: journalDescription,
  alternates: {
    canonical: "/projets",
  },
  openGraph: {
    title: "Projets et accomplissements COBEQ",
    description: journalDescription,
    url: "https://cobeq.ca/projets",
    siteName: "COBEQ",
    locale: "fr_CA",
    alternateLocale: ["en_CA"],
    type: "website",
    images: grants.map(({ poster, title, amount }) => ({ url: poster, alt: `${title} – ${amount}` })),
  },
  twitter: {
    card: "summary_large_image",
    title: "Projets et accomplissements COBEQ",
    description: journalDescription,
    images: [grants[0].poster],
  },
};

export default function ProjectsPage() {
  return (
    <div className="page-shell projects-page">
      <SiteHeader page="/projets" />

      <main>
        <header className="projects-hero">
          <div className="projects-hero-inner">
            <p>Journal du projet</p>
            <h1>Projets et accomplissements</h1>
          </div>
        </header>

        <article className="journal-grants" id="bourses" aria-labelledby="journal-grants-title">
          <div className="journal-grant-intro">
            <h2 id="journal-grants-title">Deux bourses pour le projet COBEQ</h2>
            <p>COBEQ a obtenu deux bourses pour son module robotisé de récolte de fraises hors sol.</p>
          </div>
          <div className="journal-grant-gallery">
            {grants.map(({ title, amount, poster }) => (
              <figure className="journal-grant" key={title}>
                <img src={poster} width="1122" height="1402" alt="" />
                <figcaption>
                  <span>{title}</span>
                  <span>{amount}</span>
                </figcaption>
              </figure>
            ))}
          </div>
          <p className="journal-thanks">Merci pour votre soutien!</p>
        </article>
      </main>

      <SiteFooter />
    </div>
  );
}
