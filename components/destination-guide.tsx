import { destinationDetails } from "@/data/destination-details";

export default function DestinationGuide({ placeSlug }: { placeSlug: string }) {
  const detail = destinationDetails[placeSlug];

  if (!detail) return null;

  return (
    <section className="place-details">
      <article className="inner-card">
        <p className="section-kicker">DÉCOUVRIR LA DESTINATION</p>
        <h2>Une expérience au cœur de la Tunisie</h2>
        <p>{detail.intro}</p>
      </article>

      <article className="inner-card">
        <p className="section-kicker">À VIVRE SUR PLACE</p>
        <h2>Expériences et découvertes</h2>
        <ul>
          {detail.experiences.map((experience) => (
            <li key={experience}>{experience}</li>
          ))}
        </ul>
      </article>

      <article className="inner-card">
        <p className="section-kicker">CONSEIL KACHFA</p>
        <h2>Conseil pratique</h2>
        <p>{detail.advice}</p>
      </article>
    </section>
  );
}
