import SectionPage from "@/components/section-page";

export default function CulturePage() {
  return (
    <SectionPage
      kicker="HÉRITAGE & TRADITIONS"
      title="Culture & patrimoine"
      description="Découvrez l'identité tunisienne à travers son histoire, son architecture, son artisanat et ses traditions. Chaque région possède un héritage unique qui raconte une partie de l'histoire du pays."
      cards={[
        {
          title: "Architecture traditionnelle",
          description: "Explorez les médinas, les maisons aux cours intérieures, les villages berbères et les constructions traditionnelles qui témoignent de la diversité architecturale tunisienne.",
        },
        {
          title: "Artisanat & poterie",
          description: "Découvrez les poteries de Sejnane et de Nabeul, les objets façonnés à la main et les techniques artisanales transmises de génération en génération.",
        },
        {
          title: "Gastronomie tunisienne",
          description: "Partez à la découverte des spécialités régionales, des recettes traditionnelles, des produits du terroir et des saveurs qui caractérisent la cuisine tunisienne.",
        },
        {
          title: "Patrimoine archéologique",
          description: "Remontez le temps à travers les sites antiques de Dougga, Carthage, Kerkouane et l'amphithéâtre d'El Jem.",
        },
        {
          title: "Musique & traditions",
          description: "Découvrez les expressions musicales tunisiennes, les chants populaires, les instruments traditionnels et les fêtes qui animent les différentes régions.",
        },
        {
          title: "Textiles & vêtements traditionnels",
          description: "Explorez les tissus, les broderies, les tapis et les vêtements traditionnels qui reflètent l'identité et le savoir-faire des régions tunisiennes.",
        },
        {
          title: "Médinas & souks",
          description: "Flânez dans les ruelles des médinas, découvrez les marchés traditionnels et observez la vie quotidienne ainsi que les métiers locaux.",
        },
        {
          title: "Patrimoine religieux & spirituel",
          description: "Découvrez les mosquées historiques, les monuments religieux et les lieux de mémoire qui témoignent de la richesse spirituelle et historique du pays.",
        },
      ]}
    />
  );
}