
"use client";

import dynamic from "next/dynamic";

const TourismMap = dynamic(
  () => import("@/components/tourism-map"),
  {
    ssr: false,
    loading: () => (
      <div className="tourism-map-loading">
        Chargement de la carte de Tunisie...
      </div>
    ),
  }
);

export default function TourismMapLoader() {
  return <TourismMap />;
}
