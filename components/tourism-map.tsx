
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMap,
} from "react-leaflet";
import L from "leaflet";

type Place = {
  name: string;
  region: string;
  category: string;
  description: string;
  position: [number, number];
  size: number;
  href?: string;
};

const places: Place[] = [
  {
    name: "Tunis",
    region: "Nord",
    category: "Ville & patrimoine",
    description: "La capitale, sa médina et ses sites culturels.",
    position: [36.8065, 10.1815],
    size: 22,
  },
  {
    name: "Hammamet",
    region: "Cap Bon",
    category: "Mer & séjour",
    description: "Une destination balnéaire réputée.",
    position: [36.4, 10.6167],
    size: 24,
  },
  {
    name: "Sousse",
    region: "Sahel",
    category: "Mer & patrimoine",
    description: "Médina historique et littoral méditerranéen.",
    position: [35.8256, 10.6369],
    size: 24,
  },
  {
    name: "Monastir",
    region: "Sahel",
    category: "Mer & patrimoine",
    description: "Une ville côtière connue pour son patrimoine.",
    position: [35.7779, 10.8262],
    size: 24,
  },
  {
    name: "Mahdia",
    region: "Sahel",
    category: "Mer & traditions",
    description: "Plages, port et héritage historique.",
    position: [35.5047, 11.0622],
    size: 24,
  },
  {
    name: "Djerba",
    region: "Sud-Est",
    category: "Mer & patrimoine",
    description: "Villages traditionnels et douceur méditerranéenne.",
    position: [33.8076, 10.8451],
    size: 26,
    href: "/destinations/ksar-ghilane/djerba",
  },
  {
    name: "Tozeur",
    region: "Sud-Ouest",
    category: "Oasis & désert",
    description: "Palmeraies et architecture traditionnelle.",
    position: [33.9197, 8.1335],
    size: 22,
  },
  {
    name: "Ksar Ghilane",
    region: "Sud",
    category: "Désert & aventure",
    description: "Une oasis au cœur des paysages sahariens.",
    position: [32.99, 9.637],
    size: 22,
    href: "/destinations/ksar-ghilane/ksar-ghilane",
  },
  {
    name: "Tamerza",
    region: "Sud-Ouest",
    category: "Nature & découverte",
    description: "Oasis de montagne et paysages spectaculaires.",
    position: [34.383, 7.94],
    size: 20,
    href: "/destinations/tamerza/tamerza",
  },
  {
    name: "Aïn Draham",
    region: "Nord-Ouest",
    category: "Nature & montagnes",
    description: "Forêts, air pur et paysages verdoyants.",
    position: [36.78, 8.69],
    size: 24,
    href: "/destinations/ain-draham/ain-draham",
  },
  {
    name: "Tabarka",
    region: "Nord-Ouest",
    category: "Mer & nature",
    description: "Littoral, paysages naturels et patrimoine.",
    position: [36.9544, 8.758],
    size: 24,
  },
  {
    name: "Zaghouan",
    region: "Nord-Est",
    category: "Nature & patrimoine",
    description: "Montagnes et patrimoine historique.",
    position: [36.4029, 10.1429],
    size: 22,
  },
];

function createRedIcon(size: number) {
  return L.divIcon({
    className: "kachfa-marker-wrapper",
    html: `<span class="kachfa-marker" style="--marker-size:${size}px"></span>`,
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
    popupAnchor: [0, -size / 2],
  });
}

function MapFocus({ place }: { place: Place | null }) {
  const map = useMap();

  useEffect(() => {
    if (place) {
      map.flyTo(place.position, 9, {
        duration: 1.2,
      });
    }
  }, [place, map]);

  return null;
}

export default function TourismMap() {
  const [selectedPlace, setSelectedPlace] = useState<Place | null>(null);

  return (
    <div className="tourism-map-layout">
      <aside className="tourism-map-sidebar">
        <div className="tourism-map-sidebar-heading">
          <span className="section-kicker">DESTINATIONS</span>
          <h2>Explorez les <em>lieux</em></h2>
          <p>
            Sélectionnez une destination pour la retrouver sur la carte.
          </p>
        </div>

        <div className="tourism-map-place-list">
          {places.map((place) => (
            <button
              type="button"
              key={place.name}
              className={`tourism-map-place ${selectedPlace?.name === place.name ? "active" : ""}`}
              onClick={() => setSelectedPlace(place)}
            >
              <span className="tourism-map-place-dot" />
              <span className="tourism-map-place-text">
                <strong>{place.name}</strong>
                <small>{place.region} · {place.category}</small>
              </span>
              <span className="tourism-map-place-arrow">↗</span>
            </button>
          ))}
        </div>
      </aside>

      <div className="tourism-map-frame">
        <MapContainer
          center={[34.1, 9.5]}
          zoom={6}
          minZoom={5}
          maxZoom={15}
          scrollWheelZoom={false}
          className="tourism-leaflet-map"
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          <MapFocus place={selectedPlace} />

          {places.map((place) => (
            <Marker
              key={place.name}
              position={place.position}
              icon={createRedIcon(place.size)}
              eventHandlers={{
                click: () => setSelectedPlace(place),
              }}
            >
              <Popup>
                <div className="tourism-popup">
                  <span>{place.region}</span>
                  <h3>{place.name}</h3>
                  <strong>{place.category}</strong>
                  <p>{place.description}</p>
                  <Link href={place.href ?? "/destinations"}>
                    {place.href ? "Découvrir cette région ↗" : "Voir les destinations ↗"}
                  </Link>
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>

        <div className="tourism-map-legend">
          <span className="tourism-map-legend-dot" />
          <span>Destinations touristiques</span>
        </div>
      </div>
    </div>
  );
}
