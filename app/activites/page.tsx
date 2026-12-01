import SectionPage from "@/components/section-page";

export default function ActivitesPage() {
  return (
    <SectionPage
      kicker="VIVEZ LA TUNISIE"
      title="Activités & expériences"
      description="Des forêts du Nord aux plages méditerranéennes, des oasis du Sud aux villages traditionnels : découvrez une autre manière de vivre la Tunisie à travers des expériences naturelles, maritimes et culturelles."
      cards={[
        {
          title: "Randonnée & nature",
          description: "Parcourez les sentiers forestiers, découvrez les montagnes et profitez des paysages verdoyants d'Aïn Draham.",
          href: "/destinations/ain-draham/ain-draham",
        },
        {
          title: "Observation des oiseaux",
          description: "Découvrez les paysages humides et la richesse naturelle du parc national de l'Ichkeul.",
          href: "/destinations/ain-draham/ichkeul",
        },
        {
          title: "Oasis & cascades",
          description: "Explorez les oasis de montagne, les sources naturelles et les paysages de Tamerza.",
          href: "/destinations/tamerza/tamerza",
        },
        {
          title: "Découverte du Sahara",
          description: "Découvrez les paysages sahariens, les oasis et le patrimoine du Sud tunisien.",
          href: "/destinations/ksar-ghilane/ksar-ghilane",
        },
        {
          title: "Kayak & activités nautiques",
          description: "Découvrez les activités nautiques proposées sur le littoral, selon les prestataires et les conditions locales.",
          href: "/destinations/cap-bon/kelibia",
        },
        {
          title: "Sorties en mer",
          description: "Partez à la découverte des paysages maritimes et de l'environnement insulaire de Djerba.",
          href: "/destinations/ksar-ghilane/djerba",
        },
        {
          title: "Plages & découverte du littoral",
          description: "Découvrez les côtes du Nord, leurs plages, leurs rochers et leurs paysages méditerranéens.",
          href: "/destinations/ain-draham/tabarka",
        },
        {
          title: "Artisanat & poterie",
          description: "Rencontrez les traditions artisanales et découvrez le savoir-faire des potiers de Nabeul.",
          href: "/destinations/cap-bon/nabeul",
        },
        {
          title: "Médinas & patrimoine",
          description: "Promenez-vous dans les ruelles historiques, découvrez les souks et le patrimoine de la médina de Tunis.",
          href: "/destinations/grand-tunis/medina-tunis",
        },
        {
          title: "Traditions & savoir-faire local",
          description: "Découvrez les pratiques artisanales et la poterie traditionnelle de Sejnane.",
          href: "/destinations/ain-draham/sejnane",
        },
      ]}
    />
  );
}