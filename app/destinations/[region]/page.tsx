export const instant = false;

import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import SiteLayout from "@/components/site-layout";
import { regions } from "@/data/tourism";

export function generateStaticParams() {
  return regions.map((region) => ({ region: region.slug }));
}

const realPlacePhotos: Record<string, string> = {
  "ain-draham": "/images/ain-draham.jpg",
  "tabarka": "/images/destinations/tabarka/01.jpg",
  "carthage": "/images/destinations/carthage/02.jpg",
  "medina-tunis": "/images/destinations/medina-de-tunis/01.jpg",
  "bardo": "/images/destinations/musee-du-bardo/01.jpg",
  "soliman": "/images/destinations/soliman/01.jpg",
  "sousse": "/images/destinations/sousse/01.jpg",
  "monastir": "/images/destinations/monastir/01.jpg",
  "el-jem": "/images/destinations/el-jem/01.jpg",
  "sbeitla": "/images/destinations/sbeitla/01.jpg",
  "table-jugurtha": "/images/destinations/table-de-jugurtha/01.jpg",
  "sidi-bouzid": "/images/destinations/sidi-bouzid/01.jpg",
  "tamerza": "/images/destinations/tamerza/01.jpg",
  "tozeur": "/images/destinations/tozeur/01.jpg",
  "ksar-ghilane": "/images/ksar-ghilane.jpg",
  "chenini": "/images/destinations/chenini/01.jpg",
  "ksar-ouled-soltane": "/images/destinations/ksar-ouled-soltane/01.jpg",
  "djerba": "/images/djerba.jpg",
  "houmt-souk": "/images/destinations/houmt-souk/01.jpg",
  "kerkennah": "/images/destinations/iles-kerkennah/01.jpg",
  "kerkouane": "/images/destinations/kerkouane/01.jpg",
  "ksar-hellal": "/images/destinations/ksar-hellal/01.jpg"
};
export default async function RegionPage({
  params,
}: {
  params: Promise<{ region: string }>;
}) {
  const { region: slug } = await params;
  const region = regions.find((item) => item.slug === slug);

  if (!region) notFound();

  return (
    <SiteLayout>
      <section className="inner-hero">
        <p className="section-kicker">{region.area}</p>
        <h1>{region.name}</h1>
        <p>{region.description}</p>
      </section>

      <section className="inner-grid">
        {region.places.map((place) => (
          <article className="inner-card" key={place.slug}>
                        {realPlacePhotos[place.slug] && (
              <div
                style={{
                  position: "relative",
                  width: "100%",
                  height: "190px",
                  overflow: "hidden",
                  borderRadius: "12px",
                  marginBottom: "16px",
                }}
              >
                <Image
                  src={realPlacePhotos[place.slug]}
                  alt={`Photo de ${place.name}`}
                  fill
                  sizes="(max-width: 700px) 100vw, 33vw"
                  style={{ objectFit: "cover" }}
                />
              </div>
            )}
            <p className="section-kicker">{region.name}</p>
            <h2>{place.name}</h2>
            <p>{place.description}</p>
            <Link className="text-link" href={`/destinations/${region.slug}/${place.slug}`}>
              Découvrir ce lieu ↗
            </Link>
          </article>
        ))}
      </section>
    </SiteLayout>
  );
}