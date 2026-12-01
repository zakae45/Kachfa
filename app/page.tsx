"use client";


import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

const destinations = [
  {
    name: "Aïn Draham", nameAr: "عين دراهم",
    region: "NORD-OUEST",
    category: "Nature & montagnes",
    description: "Forêts, air pur et paysages verdoyants.",
    image: "/images/ain-draham.jpg",
    slug: "ain-draham",
    regionSlug: "ain-draham",
    number: "01",
  },
  {
    name: "Djerba",
    region: "SUD-EST",
    category: "Mer & patrimoine",
    description: "Villages traditionnels et douceur méditerranéenne.",
    image: "/images/djerba.jpg",
    slug: "djerba",
    regionSlug: "ksar-ghilane",
    number: "02",
  },
  {
    name: "Ksar Ghilane",
    region: "SUD",
    category: "Désert & aventure",
    description: "Une oasis au cœur des paysages sahariens.",
    image: "/images/ksar-ghilane.jpg",
    slug: "ksar-ghilane",
    regionSlug: "ksar-ghilane",
    number: "03",
  },
  {
    name: "Tamerza",
    region: "SUD-OUEST",
    category: "Nature & découverte",
    description: "Oasis de montagne et paysages spectaculaires.",
    image: "/images/tamerza.jpg",
    slug: "tamerza",
    regionSlug: "tamerza",
    number: "04",
  },
];

const experiences = [
  {
    title: "Nature & randonnée",
    subtitle: "Marcher au rythme de la nature",
    image: "/images/ain-draham.jpg",
    number: "01",
  },
  {
    title: "Aventure & désert",
    subtitle: "Explorer les grands espaces",
    image: "/images/ksar-ghilane.jpg",
    number: "02",
  },
  {
    title: "Mer & nautisme",
    subtitle: "Vivre la Méditerranée autrement",
    image: "/images/djerba.jpg",
    number: "03",
  },
  {
    title: "Culture & patrimoine",
    subtitle: "Rencontrer l'histoire tunisienne",
    image: "/images/tamerza.jpg",
    number: "04",
  },
];

const collections = [
  {
    title: "Les trésors du Nord",
    description: "Forêts, montagnes et villages authentiques.",
    image: "/images/ain-draham.jpg",
    number: "01",
  },
  {
    title: "Escapades dans le désert",
    description: "Oasis, dunes et nuits sous les étoiles.",
    image: "/images/ksar-ghilane.jpg",
    number: "02",
  },
  {
    title: "Entre mer et patrimoine",
    description: "Découvertes côtières et traditions tunisiennes.",
    image: "/images/djerba.jpg",
    number: "03",
  },
];

export default function Home() {
  const [language, setLanguage] = useState<"fr" | "ar">("fr");
  const isArabic = language === "ar";

  useEffect(() => {
    const saved = localStorage.getItem("kachfa-language");
    if (saved === "ar" || saved === "fr") setLanguage(saved);
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = isArabic ? "rtl" : "ltr";
    localStorage.setItem("kachfa-language", language);
  }, [language, isArabic]);

  return (
    <main className="home-page">
      <header className="site-header">
        <Link className="brand" href="/">
          KACHFA<span className="brand-dot">.</span>
        </Link>

        <nav className="main-nav" aria-label="Navigation principale">
          <Link href="/destinations">Destinations</Link>
          <Link href="/activites">Expériences</Link>
          <Link href="/hebergements">Hébergements</Link>
          <Link href="/culture">Culture</Link>
          <Link href="/carte">Carte</Link>
        </nav>

        <div className="header-language" role="group" aria-label="Language">
          <button
            type="button"
            className={`language-button ${!isArabic ? "is-active" : ""}`}
            aria-pressed={!isArabic}
            onClick={() => setLanguage("fr")}
          >
            FR
          </button>
          <span className="language-divider">/</span>
          <button
            type="button"
            className={`language-button ${isArabic ? "is-active" : ""}`}
            aria-pressed={isArabic}
            onClick={() => setLanguage("ar")}
          >
            AR
          </button>
        </div>
      </header>

      <section className="home-hero">
        <div className="home-hero-copy">
          <p className="section-kicker">LE TOURISME AUTREMENT · TUNISIE</p>
          <h1>
            Découvrez
            <br />
            <em>l’inattendu.</em>
          </h1>
          <p className="home-hero-description">
            Au-delà des chemins connus, une Tunisie authentique vous attend.
            Explorez ses paysages, ses traditions et ses expériences uniques.
          </p>
          <Link className="primary-button" href="/destinations">
            Explorer la Tunisie <span>↗</span>
          </Link>
          <span className="home-hero-note">UNE INVITATION À VOYAGER AUTREMENT</span>
        </div>

        <div className="home-hero-image">
          <Image
            src="/images/ain-draham.jpg"
            alt="Paysage naturel de la Tunisie"
            fill
            priority
            sizes="(max-width: 800px) 100vw, 55vw"
          />
          <div className="home-hero-image-caption">
            <span>LA BEAUTÉ À L’ÉTAT PUR</span>
            <span>TUNISIE · À EXPLORER</span>
          </div>
        </div>
      </section>

      <section className="home-intro">
        <p className="section-kicker">L’ESPRIT KACHFA</p>
        <h2>
          La Tunisie, <em>autrement.</em>
        </h2>
        <p>
          Des montagnes du Nord aux étendues du Sud, découvrez des lieux
          singuliers et des expériences qui donnent un autre sens au voyage.
        </p>
      </section>

      <section className="home-section" id="destinations">
        <div className="home-section-heading">
          <div>
            <p className="section-kicker">À TRAVERS LA TUNISIE</p>
            <h2>Destinations <em>à découvrir</em></h2>
          </div>
          <Link className="text-link" href="/destinations">
            Toutes les destinations ↗
          </Link>
        </div>

        <div className="home-destination-grid">
          {destinations.map((place) => (
            <Link
              className="home-destination-card"
              href={`/destinations/${place.regionSlug}/${place.slug}`}
              key={place.slug}
            >
              <div className="home-card-image">
                <Image
                  src={place.image}
                  alt={`Paysage de ${place.name}`}
                  fill
                  sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 25vw"
                />
                <span className="home-card-number">{place.number}</span>
                <span className="home-card-category">{place.category}</span>
              </div>
              <div className="home-card-content">
                <span className="home-card-region">{place.region}</span>
                <h3>{place.name}</h3>
                <p>{place.description}</p>
                <span className="home-card-link">Explorer le lieu ↗</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="home-experiences" id="experiences">
        <div className="home-section-heading">
          <div>
            <p className="section-kicker">VOTRE VOYAGE, VOTRE ENVIE</p>
            <h2>Qu’aimeriez-vous <em>découvrir ?</em></h2>
          </div>
          <p>Choisissez l’expérience qui vous ressemble.</p>
        </div>

        <div className="home-experience-grid">
          {experiences.map((item) => (
            <Link href="/activites" className="home-experience-card" key={item.number}>
              <Image src={item.image} alt="" fill sizes="(max-width: 700px) 100vw, 25vw" />
              <span className="home-experience-number">{item.number}</span>
              <div className="home-experience-caption">
                <h3>{item.title}</h3>
                <p>{item.subtitle}</p>
              </div>
              <span className="home-experience-arrow">↗</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="home-section home-collections">
        <div className="home-section-heading">
          <div>
            <p className="section-kicker">L’UNIVERS KACHFA</p>
            <h2>Nos <em>collections</em></h2>
          </div>
          <p>Trois façons de découvrir les richesses de la Tunisie.</p>
        </div>

        <div className="home-collection-grid">
          {collections.map((item) => (
            <Link href="/destinations" className="home-collection-card" key={item.number}>
              <div className="home-collection-image">
                <Image src={item.image} alt="" fill sizes="(max-width: 700px) 100vw, 33vw" />
              </div>
              <div className="home-collection-content">
                <span>{item.number} — COLLECTION</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <span className="home-card-link">Découvrir ↗</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="home-stay" id="hebergements">
        <div className="home-stay-image">
          <Image
            src="/images/djerba.jpg"
            alt="Paysage et architecture de Djerba"
            fill
            sizes="(max-width: 800px) 100vw, 50vw"
          />
        </div>
        <div className="home-stay-copy">
          <p className="section-kicker">SÉJOURNER AUTREMENT</p>
          <h2>
            Des lieux où <em>vivre l’expérience.</em>
          </h2>
          <p>
            Maisons d’hôtes, gîtes ruraux, écolodges et hébergements
            traditionnels : découvrez différentes façons de séjourner
            au plus près des régions tunisiennes.
          </p>
          <Link className="primary-button" href="/hebergements">
            Découvrir les hébergements ↗
          </Link>
        </div>
      </section>

      <section className="home-map-section">
        <div className="home-map-copy">
          <p className="section-kicker">DU NORD AU SUD</p>
          <h2>
            Une Tunisie, <em>mille découvertes.</em>
          </h2>
          <p>
            Explorez les différentes régions et découvrez leurs paysages,
            leurs activités et leurs hébergements.
          </p>
          <Link className="primary-button" href="/carte">
            Explorer la carte ↗
          </Link>
        </div>
        <div className="home-map-art" aria-label="Illustration des régions tunisiennes">
          <span className="home-map-label label-north">NORD</span>
          <span className="home-map-label label-center">CENTRE</span>
          <span className="home-map-label label-south">SUD</span>
          <span className="home-map-dot dot-one" />
          <span className="home-map-dot dot-two" />
          <span className="home-map-dot dot-three" />
          <span className="home-map-dot dot-four" />
          <span className="home-map-caption">TUNISIE · À EXPLORER</span>
        </div>
      </section>

      <section className="home-culture" id="culture">
        <div className="home-culture-image">
          <Image src="/images/tamerza.jpg" alt="Patrimoine naturel tunisien" fill sizes="100vw" />
        </div>
        <div className="home-culture-copy">
          <p className="section-kicker">AU-DELÀ DES PAYSAGES</p>
          <h2>
            Découvrez l’âme <em>de la Tunisie.</em>
          </h2>
          <p>
            Artisanat, architecture, gastronomie et traditions :
            chaque région raconte une histoire.
          </p>
          <Link className="secondary-button" href="/culture">
            Explorer la culture ↗
          </Link>
        </div>
      </section>

      <footer className="site-footer">
        <Link className="brand footer-brand" href="/">
          KACHFA<span className="brand-dot">.</span>
        </Link>
        <p>Découvrez l’inattendu.</p>
        <span>© 2026 KACHFA — Tous droits réservés.</span>
      </footer>
    </main>
  );
}
