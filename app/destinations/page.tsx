import Image from "next/image";
import Link from "next/link";
import SiteLayout from "@/components/site-layout";
import { regions } from "@/data/tourism";

export default function DestinationsPage() {
  const totalPlaces = regions.reduce(
    (total, region) => total + region.places.length,
    0
  );

  return (
    <SiteLayout>
      <section className="destinations-intro">
        <div>
          <p className="section-kicker">EXPLOREZ LA TUNISIE</p>
          <h1>
            Nos <em>destinations</em>
          </h1>
          <p>
            Des paysages préservés aux villages authentiques,
            découvrez une autre facette de la Tunisie.
            Explorez les différentes régions et choisissez votre prochaine découverte.
          </p>
        </div>

        <div className="destinations-count">
          <span>{String(regions.length).padStart(2, "0")} régions</span>
          <span>{String(totalPlaces).padStart(2, "0")} lieux à explorer</span>
        </div>
      </section>

      <section className="destinations-grid">
        {regions.map((region, index) => (
          <article
            className={`destination-card ${
              index === 0 ? "destination-card-featured" : ""
            }`}
            key={region.slug}
          >
            <Link
              href={`/destinations/${region.slug}`}
              className="destination-image-link"
            >
              <div className="destination-image">
                <Image
                  src={region.image}
                  alt={region.imageAlt}
                  fill
                  sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw"
                  priority={index === 0}
                />
                <span className="destination-number">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>

              <div className="destination-content">
                <span className="section-kicker">{region.area}</span>
                <h2>{region.name}</h2>
                <p>{region.description}</p>

                <div className="destination-bottom">
                  <span>{region.category}</span>
                  <span>{region.places.length} lieux</span>
                  <span className="destination-arrow">↗</span>
                </div>
              </div>
            </Link>
          </article>
        ))}
      </section>
    </SiteLayout>
  );
}