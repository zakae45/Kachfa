import SectionPage from "@/components/section-page";

export default function HebergementsPage() {
  return (
    <SectionPage
      kicker="SÉJOURNEZ AUTREMENT"
      title="Hébergements authentiques"
      description="Maisons traditionnelles, écolodges, gîtes ruraux et séjours au cœur de la nature : découvrez des façons différentes de vivre la Tunisie, au plus près de ses paysages, de ses habitants et de ses traditions."
      cards={[
        {
          title: "Maisons d’hôtes",
          description: "Profitez d’un accueil convivial et découvrez l’hospitalité tunisienne dans des maisons à taille humaine, souvent aménagées dans un style traditionnel.",
        },
        {
          title: "Écolodges",
          description: "Séjournez dans un environnement naturel et privilégiez une expérience attentive à la simplicité, au paysage et au respect de l’environnement.",
        },
        {
          title: "Gîtes ruraux",
          description: "Découvrez la vie à la campagne, les paysages agricoles et les traditions locales dans les régions tunisiennes.",
        },
        {
          title: "Hébergements traditionnels",
          description: "Découvrez des maisons et demeures inspirées de l’architecture locale, de leurs cours intérieures à leurs matériaux traditionnels.",
        },
        {
          title: "Campements sahariens",
          description: "Découvrez l’expérience du séjour dans le désert et profitez des paysages du Sahara dans un hébergement adapté au milieu naturel.",
        },
        {
          title: "Auberges de montagne",
          description: "Choisissez un séjour au cœur des régions montagneuses pour découvrir les forêts, les villages et les sentiers de randonnée.",
        },
        {
          title: "Séjours à la ferme",
          description: "Rapprochez-vous de la vie agricole et des traditions rurales à travers une expérience de séjour dans un cadre champêtre.",
        },
        {
          title: "Hébergements en bord de mer",
          description: "Profitez des paysages côtiers, des villages maritimes et de l’ambiance méditerranéenne lors d’un séjour près de la mer.",
        },
      ]}
      note="Les hébergements présentés sont des catégories de séjour. Les établissements, disponibilités, services et tarifs doivent être vérifiés directement auprès des prestataires."
    />
  );
}