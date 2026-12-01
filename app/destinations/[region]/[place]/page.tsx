import { additionalPhotosByPlace } from "@/data/destination-photo-additions";
import { destinationPhotoReplacements } from "@/data/destination-photo-replacements";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import SiteLayout from "@/components/site-layout";
import DestinationEntryFees from "@/components/destination-entry-fees";
import DestinationGuide from "@/components/destination-guide";
import { regions } from "@/data/tourism";

type DestinationPhoto = {
  src: string;
  author: string;
  source: string;
  license: string;
  licenseUrl?: string;
  illustration?: boolean;
};

const photosByPlace: Record<string, DestinationPhoto[]> = {
  "ain-draham": [
    {
      src: "/images/ain-draham.jpg",
      author: "Smailtn",
      source: "https://commons.wikimedia.org/wiki/File:For%C3%AAt_de_A%C3%AFn_Drahem.jpg",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    },
  ],
  "tabarka": [
    {
      src: "/images/destinations/tabarka/01.jpg",
      author: "Citizen59",
      source: "https://commons.wikimedia.org/wiki/File:VueCollineTabarka.JPG",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
    },
  ],
  "carthage": [
    {
      src: "/images/destinations/carthage/02.jpg",
      author: "Profburp",
      source: "https://commons.wikimedia.org/wiki/File:Carthage_sud_urbanisation.jpg",
      license: "Public domain",
    },
  ],
  "bardo": [
    {
      src: "/images/destinations/musee-du-bardo/01.jpg",
      author: "Herbert Frank",
      source: "https://commons.wikimedia.org/wiki/File:Tunis,_Museum_Bardo.jpg",
      license: "CC BY 2.0",
      licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
    },
    {
      src: "/images/destinations/musee-du-bardo/02.jpg",
      author: "Walid Mahfoudh",
      source: "https://commons.wikimedia.org/wiki/File:Bardo_Museum_Hall.jpg",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
    },
  ],
  "medina-tunis": [
    {
      src: "/images/destinations/medina-de-tunis/01.jpg",
      author: "Sami Mlouhi",
      source: "https://commons.wikimedia.org/wiki/Category:M%C3%A9dina_of_Tunis",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    },
  ],
  "soliman": [
    {
      src: "/images/destinations/soliman/01.jpg",
      author: "Dag Endresen",
      source: "https://commons.wikimedia.org/wiki/File:Soliman_Tunisia.jpg",
      license: "CC BY 2.0",
      licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
    },
  ],
  "sousse": [
    {
      src: "/images/destinations/sousse/01.jpg",
      author: "BishkekRocks",
      source: "https://commons.wikimedia.org/wiki/File:Sousse_Kasbah.JPG",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
    },
  ],
  "monastir": [
    {
      src: "/images/destinations/monastir/01.jpg",
      author: "Gorik Francois",
      source: "https://commons.wikimedia.org/wiki/File:View_of_Monastir_from_the_ribat_tower.jpg",
      license: "CC BY-SA 2.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/",
    },
  ],
  "el-jem": [
    {
      src: "/images/destinations/el-jem/01.jpg",
      author: "Carole Raddato",
      source: "https://commons.wikimedia.org/wiki/File:The_Amphitheatre_of_El_Jem,_built_around_AD_238_in_Thysdrus_in_Africa_Proconsularis,_the_estimated_capacity_is_35,000,_Tunisia_-_52717762494.jpg",
      license: "CC BY-SA 2.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/",
    },
  ],
  "sbeitla": [
    {
      src: "/images/destinations/sbeitla/01.jpg",
      author: "Bernard Gagnon",
      source: "https://commons.wikimedia.org/wiki/File:Sbeitla_10.jpg",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
    },
    {
      src: "/images/destinations/sbeitla/02.jpg",
      author: "Bernard Gagnon",
      source: "https://commons.wikimedia.org/wiki/File:Sbeitla_05.jpg",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
    },
  ],
  "table-jugurtha": [
    {
      src: "/images/destinations/table-de-jugurtha/01.jpg",
      author: "Anatiomaros",
      source: "https://commons.wikimedia.org/wiki/File:Table_de_Jugurtha_01.JPG",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
    },
  ],
  "sidi-bouzid": [
    {
      src: "/images/destinations/sidi-bouzid/01.jpg",
      author: "Snipervga",
      source: "https://commons.wikimedia.org/wiki/File:Sidi_Bouzid_El_Jadida_.jpg",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    },
  ],
  "tamerza": [
    {
      src: "/images/destinations/tamerza/01.jpg",
      author: "Cyril Romier",
      source: "https://commons.wikimedia.org/wiki/File:Tamerza_-_the_swallowing_old_village.jpg",
      license: "CC BY 2.0",
      licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
    },
  ],
  "tozeur": [
    {
      src: "/images/destinations/tozeur/01.jpg",
      author: "Rawen Ab",
      source: "https://commons.wikimedia.org/wiki/File:Tozeur_sud_tunisien.jpg",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    },
  ],
  "ksar-ghilane": [
    {
      src: "/images/ksar-ghilane.jpg",
      author: "Jérôme Prax",
      source: "https://commons.wikimedia.org/wiki/File:Ksar_Ghilane,_Tunisia_(Unsplash).jpg",
      license: "CC0 1.0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
    },
  ],
  "chenini": [
    {
      src: "/images/destinations/chenini/01.jpg",
      author: "Wikitestaccountlogin",
      source: "https://commons.wikimedia.org/wiki/File:Chenini_2021.jpg",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    },
  ],
  "ksar-ouled-soltane": [
    {
      src: "/images/destinations/ksar-ouled-soltane/01.jpg",
      author: "Ian Sewell",
      source: "https://commons.wikimedia.org/wiki/File:Ksar_Ouled_Soltane_01.jpg",
      license: "CC BY 2.5",
      licenseUrl: "https://creativecommons.org/licenses/by/2.5/",
    },
  ],
  "djerba": [
    {
      src: "/images/djerba.jpg",
      author: "Synek125",
      source: "https://commons.wikimedia.org/wiki/File:Houmt_el_souk.jpg",
      license: "CC BY 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by/3.0/",
    },
  ],
  "houmt-souk": [
    {
      src: "/images/destinations/houmt-souk/01.jpg",
      author: "Chesdovi",
      source: "https://commons.wikimedia.org/wiki/File:Houmt_Souk_May_2007.JPG",
      license: "CC BY 2.5",
      licenseUrl: "https://creativecommons.org/licenses/by/2.5/",
    },
  ],
  "kerkennah": [
    {
      src: "/images/destinations/iles-kerkennah/01.jpg",
      author: "NASA",
      source: "https://commons.wikimedia.org/wiki/File:Kerkennah.jpg",
      license: "Public domain",
    },
  ],
};

export function generateStaticParams() {
  return regions.flatMap((region) =>
    region.places.map((place) => ({
      region: region.slug,
      place: place.slug,
    }))
  );
}

export default async function PlacePage({
  params,
}: {
  params: Promise<{ region: string; place: string }>;
}) {
  const { region: regionSlug, place: placeSlug } = await params;

  const region = regions.find((item) => item.slug === regionSlug);
  const place = region?.places.find((item) => item.slug === placeSlug);

  if (!region || !place) notFound();

  const relatedPlaces = region.places.filter(
    (item) => item.slug !== place.slug
  );
    const replacementPhotos = (destinationPhotoReplacements as unknown as Record<string, readonly DestinationPhoto[]>)[place.slug];
    const photos: readonly DestinationPhoto[] = replacementPhotos ?? [...(photosByPlace[place.slug] ?? []), ...(additionalPhotosByPlace[place.slug] ?? [])];

  return (
    <SiteLayout>
      <section className="inner-hero">
        <p className="section-kicker">
          {region.name} · {region.area}
        </p>

        <h1>{place.name}</h1>

        <p>{place.description}</p>

        <Link
          className="text-link"
          href={`/destinations/${region.slug}`}
        >
          ← Retour à {region.name}
        </Link>
      </section>

      {photos.length > 0 ? (
        <section
          className="place-photo-gallery"
          aria-label={`Visuels de ${place.name}`}
          style={{ marginBottom: "36px" }}
        >
          <p className="section-kicker">GALERIE PHOTOGRAPHIQUE</p>

          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                photos.length > 1
                  ? "repeat(auto-fit, minmax(260px, 1fr))"
                  : "minmax(0, 1fr)",
              gap: "20px",
            }}
          >
            {photos.map((photo, index) => (
              <figure key={photo.src} style={{ margin: 0, minWidth: 0 }}>
                <div
                  style={{
                    position: "relative",
                    width: "100%",
                    height: "clamp(230px, 38vw, 440px)",
                    overflow: "hidden",
                    borderRadius: "18px",
                  }}
                >
                  <Image
                    src={photo.src}
                    alt={`${place.name} — photographie ${index + 1}`}
                    fill
                    sizes="(max-width: 700px) 100vw, 50vw"
                    style={{ objectFit: "cover" }}
                  />
                </div>

                <figcaption
                  style={{
                    marginTop: "9px",
                    fontSize: "12px",
                    lineHeight: 1.7,
                    color: "var(--muted)",
                  }}
                >
                  {photo.illustration ? (
                    <span>Illustration originale KACHFA — représentation visuelle, non photographique.</span>
                  ) : (
                    <>
                      Photo : {photo.author} ·{" "}
                      <a href={photo.source} target="_blank" rel="noreferrer">
                        Source
                      </a>{" "}
                      ·{" "}
                      {photo.licenseUrl ? (
                        <a href={photo.licenseUrl} target="_blank" rel="noreferrer">
                          {photo.license}
                        </a>
                      ) : (
                        photo.license
                      )}
                    </>
                  )}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      ) : (
        <section className="place-details">
          <article className="inner-card">
            <p className="section-kicker">GALERIE PHOTOGRAPHIQUE</p>
            <h2>Photos à ajouter</h2>
            <p>
              Nous préparons des photographies vérifiées pour cette destination.
            </p>
          </article>
        </section>
      )}

      <DestinationEntryFees placeSlug={place.slug} />

      <DestinationGuide placeSlug={place.slug} />

      <section className="place-details">
        <article className="inner-card">
          <p className="section-kicker">LA DESTINATION</p>
          <h2>À propos de {place.name}</h2>
          <p>{place.description}</p>
        </article>

        <article className="inner-card">
          <p className="section-kicker">SA RÉGION</p>
          <h2>{region.name}</h2>
          <p>{region.description}</p>
          <p>{region.category}</p>
          <p>
            <strong>Gouvernorat :</strong> {place.location.governorate}
          </p>
          <p>
            <strong>Localité :</strong> {place.location.locality}
          </p>
          <p>
            <strong>Coordonnées :</strong> {place.location.latitude},{" "}
            {place.location.longitude}
          </p>
          <p>
            <a
              href={place.location.sourceUrl}
              target="_blank"
              rel="noreferrer"
            >
              Vérifier le repère sur{" "}
              {place.location.sourceUrl.includes("openstreetmap.org")
                ? "OpenStreetMap"
                : "Wikipédia"}
            </a>
          </p>
        </article>
      </section>

      {relatedPlaces.length > 0 && (
        <section className="place-related">
          <div className="home-section-heading">
            <div>
              <p className="section-kicker">POUR CONTINUER</p>
              <h2>
                À découvrir <em>dans la même région</em>
              </h2>
            </div>
          </div>

          <div className="inner-grid">
            {relatedPlaces.map((item) => (
              <article className="inner-card" key={item.slug}>
                <p className="section-kicker">{region.name}</p>
                <h2>{item.name}</h2>
                <p>{item.description}</p>

                <Link
                  className="text-link"
                  href={`/destinations/${region.slug}/${item.slug}`}
                >
                  Découvrir ce lieu ↗
                </Link>
              </article>
            ))}
          </div>
        </section>
      )}

      <p className="back-link">
        <Link href={`/destinations/${region.slug}`}>
          ← Toutes les destinations de {region.name}
        </Link>
      </p>
    </SiteLayout>
  );
}
