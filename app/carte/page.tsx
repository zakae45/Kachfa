
import SiteLayout from "@/components/site-layout";
import TourismMapLoader from "@/components/tourism-map-loader";

export default function CartePage() {
  return (
    <SiteLayout>
      <section className="map-page-intro">
        <p className="section-kicker">REPÈRES & DESTINATIONS</p>
        <h1>
          Explorez la <em>Tunisie</em>
        </h1>
        <p>
          Du Nord au Sud, découvrez les destinations, les paysages
          et les lieux remarquables de la Tunisie.
        </p>
      </section>

      <section className="map-explorer-section">
        <TourismMapLoader />
      </section>
    </SiteLayout>
  );
}
