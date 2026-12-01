import SectionPage from "@/components/section-page";

export default function AProposPage() {
  return (
    <SectionPage
      kicker="NOTRE VISION"
      title="À propos de KACHFA"
      description="KACHFA vous invite à découvrir une autre facette de la Tunisie, loin des itinéraires habituels."
      cards={[
        { title: "Notre mission", description: "Mettre en valeur les destinations, les expériences et le patrimoine du tourisme alternatif tunisien." },
        { title: "Notre approche", description: "Présenter des idées de découverte avec des informations claires et accessibles." },
        { title: "Notre destination", description: "Une Tunisie diverse, authentique et pleine de lieux à explorer." },
      ]}
    />
  );
}
