import Link from "next/link";
import SiteLayout from "@/components/site-layout";

type Card = {
  title: string;
  description: string;
  href?: string;
  label?: string;
};

export default function SectionPage({
  kicker,
  title,
  description,
  cards,
  note,
}: {
  kicker: string;
  title: string;
  description: string;
  cards: Card[];
  note?: string;
}) {
  return (
    <SiteLayout>
      <section className="inner-hero">
        <p className="section-kicker">{kicker}</p>
        <h1>{title}</h1>
        <p>{description}</p>
      </section>

      <section className="inner-grid">
        {cards.map((card) => (
          <article className="inner-card" key={card.title}>
            <h2>{card.title}</h2>
            <p>{card.description}</p>
            {card.href && (
              <Link className="text-link" href={card.href}>
                {card.label ?? "Découvrir"} ↗
              </Link>
            )}
          </article>
        ))}
      </section>

      {note && <p className="sample-note">{note}</p>}
    </SiteLayout>
  );
}
