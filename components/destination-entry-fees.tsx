type EntryFee = {
  attraction: string;
  category: string;
  general: number;
  resident: number;
  general2027?: number;
};

type PlaceFees = {
  entries: EntryFee[];
  combinedTicket?: {
    label: string;
    current: number;
    from2027: number;
  };
  futureNote?: string;
};

type IndicativeVisitBudget = {
  maximum: 5 | 8;
  basis: string;
};

const feesByPlace: Record<string, PlaceFees> = {
  "carthage": {
    entries: [{
      attraction: "Sites et musée de Carthage (billet groupé)",
      category: "B",
      general: 20,
      resident: 9,
      general2027: 30,
    }],
    combinedTicket: {
      label: "Billet unique : musée national du Bardo + sites archéologiques de Carthage",
      current: 45,
      from2027: 70,
    },
    futureNote: "À partir du 1er janvier 2028, les sites archéologiques de Carthage passent en catégorie A.",
  },
  "bardo": {
    entries: [{
      attraction: "Musée national du Bardo",
      category: "A",
      general: 30,
      resident: 8,
      general2027: 45,
    }],
    combinedTicket: {
      label: "Billet unique : musée national du Bardo + sites archéologiques de Carthage",
      current: 45,
      from2027: 70,
    },
  },
  "el-jem": {
    entries: [{
      attraction: "Site et musée d'El Jem (billet groupé)",
      category: "B",
      general: 20,
      resident: 8,
      general2027: 30,
    }],
    futureNote: "À partir du 1er janvier 2028, l'amphithéâtre et le musée d'El Jem passent en catégorie A.",
  },
  "kairouan": {
    entries: [{
      attraction: "Sites et monuments de Kairouan (billet groupé)",
      category: "B",
      general: 20,
      resident: 8,
      general2027: 30,
    }],
    futureNote: "À partir du 1er janvier 2028, les monuments historiques de Kairouan passent en catégorie A.",
  },
  "sbeitla": {
    entries: [{
      attraction: "Site et musée de Sbeïtla",
      category: "D",
      general: 8,
      resident: 5,
    }],
  },
  "kerkourane": {
    entries: [{
      attraction: "Site et musée de Kerkouane",
      category: "D",
      general: 8,
      resident: 5,
    }],
  },
  "dougga": {
    entries: [{
      attraction: "Site archéologique de Dougga",
      category: "D",
      general: 8,
      resident: 5,
    }],
  },
  "bulla-regia": {
    entries: [{
      attraction: "Site archéologique de Bulla Regia",
      category: "D",
      general: 8,
      resident: 5,
    }],
  },
  "sousse": {
    entries: [
      {
        attraction: "Musée de Sousse",
        category: "C",
        general: 10,
        resident: 5,
      },
      {
        attraction: "Ribat de Sousse",
        category: "D",
        general: 8,
        resident: 5,
      },
    ],
  },
  "monastir": {
    entries: [
      {
        attraction: "Musée du leader Habib Bourguiba",
        category: "C",
        general: 10,
        resident: 5,
      },
      {
        attraction: "Ribat de Monastir",
        category: "D",
        general: 8,
        resident: 5,
      },
      {
        attraction: "Musée des Arts et Traditions populaires de Monastir",
        category: "E",
        general: 5,
        resident: 4,
      },
    ],
  },
  "djerba": {
    entries: [
      {
        attraction: "Musée des Arts et Traditions populaires de Djerba",
        category: "D",
        general: 8,
        resident: 5,
      },
      {
        attraction: "Borj Ghazi Mustapha",
        category: "D",
        general: 8,
        resident: 5,
      },
    ],
  },
  "kelibia": {
    entries: [{
      attraction: "Fort de Kélibia",
      category: "D",
      general: 8,
      resident: 5,
    }],
  },
  "hammamet": {
    entries: [{
      attraction: "Borj de Hammamet",
      category: "D",
      general: 8,
      resident: 5,
    }],
  },
  "el-haouaria": {
    entries: [{
      attraction: "Site de l'El Haouaria",
      category: "D",
      general: 8,
      resident: 5,
    }],
  },
  "nabeul": {
    entries: [{
      attraction: "Musée de Nabeul",
      category: "D",
      general: 8,
      resident: 5,
    }],
  },
  "medina-tunis": {
    entries: [
      {
        attraction: "Mosquée Zitouna",
        category: "E",
        general: 5,
        resident: 4,
      },
      {
        attraction: "Musée Dar Ben Abdallah",
        category: "E",
        general: 5,
        resident: 4,
      },
      {
        attraction: "Tourbet El Bey",
        category: "E",
        general: 5,
        resident: 4,
      },
    ],
  },
  "le-kef": {
    entries: [{
      attraction: "Musée du Kef",
      category: "E",
      general: 5,
      resident: 4,
    }],
  },
  "douz": {
    entries: [{
      attraction: "Musée de Douz",
      category: "E",
      general: 5,
      resident: 4,
    }],
  },
  "gafsa": {
    entries: [{
      attraction: "Musée de Gafsa",
      category: "E",
      general: 5,
      resident: 4,
    }],
  },
  "moknine": {
    entries: [{
      attraction: "Musée archéologique et ethnographique de Moknine",
      category: "E",
      general: 5,
      resident: 4,
    }],
  },
  "zarzis": {
    entries: [{
      attraction: "Musée de Zarzis",
      category: "D",
      general: 8,
      resident: 5,
    }],
  },
  "gabes": {
    entries: [{
      attraction: "Musée des Arts et Traditions populaires de Gabès",
      category: "E",
      general: 5,
      resident: 4,
    }],
  },
  "mahdia": {
    entries: [
      {
        attraction: "Borj de Mahdia",
        category: "D",
        general: 8,
        resident: 5,
      },
      {
        attraction: "Musée de Mahdia",
        category: "D",
        general: 8,
        resident: 5,
      },
    ],
  },
  "makthar": {
    entries: [{
      attraction: "Musée et site de Makthar",
      category: "D",
      general: 8,
      resident: 5,
    }],
  },
};

const indicativeVisitBudgets: Record<string, IndicativeVisitBudget> = {
  "ain-draham": { maximum: 8, basis: "Balade autonome en forêt ou en montagne; activités guidées exclues." },
  "tabarka": { maximum: 5, basis: "Promenade autonome sur le littoral; activités marines exclues." },
  "bizerte": { maximum: 5, basis: "Promenade autonome dans la ville et au port; musées et consommations exclus." },
  "ichkeul": { maximum: 8, basis: "Découverte autonome d'un espace naturel; tout droit d'accès du parc reste à confirmer." },
  "sejnane": { maximum: 5, basis: "Découverte du village; achats d'artisanat et visites d'atelier exclus." },
  "cap-nego": { maximum: 8, basis: "Promenade autonome en milieu naturel; accès et état des chemins à confirmer." },
  "rafraf": { maximum: 5, basis: "Promenade autonome au village ou sur le littoral; activités payantes exclues." },
  "ain-soltane": { maximum: 8, basis: "Promenade autonome en milieu forestier; accès aux chemins à confirmer." },
  "sidi-bou-said": { maximum: 5, basis: "Promenade autonome dans les rues publiques; musées, achats et consommations exclus." },
  "la-marsa": { maximum: 5, basis: "Promenade autonome dans les espaces publics; plages privées et consommations exclues." },
  "gammarth": { maximum: 5, basis: "Promenade autonome dans les espaces publics; accès aux établissements privés exclu." },
  "sidi-thabet": { maximum: 5, basis: "Découverte autonome du village et de ses espaces publics; activités privées exclues." },
  "korbous": { maximum: 8, basis: "Promenade autonome et points de vue; sources, soins et établissements thermaux exclus." },
  "rafraf-cap-bon": { maximum: 5, basis: "Promenade autonome sur le littoral public; baignade et activités payantes exclues." },
  "soliman": { maximum: 5, basis: "Promenade autonome dans les espaces publics; sorties et services payants exclus." },
  "zaghouan": { maximum: 8, basis: "Découverte autonome du paysage et du patrimoine extérieur; visites guidées exclues." },
  "port-el-kantaoui": { maximum: 5, basis: "Promenade autonome dans les espaces accessibles de la marina; excursions exclues." },
  "ksar-hellal": { maximum: 5, basis: "Promenade autonome dans les espaces publics de la ville; achats et consommations exclus." },
  "bekalta": { maximum: 5, basis: "Promenade autonome sur les espaces publics côtiers; activités maritimes exclues." },
  "kasserine": { maximum: 5, basis: "Découverte autonome des espaces publics de la ville; musées et excursions exclus." },
  "table-jugurtha": { maximum: 8, basis: "Découverte autonome du relief; accès, accompagnement et conditions du site à confirmer." },
  "bouhedma": { maximum: 8, basis: "Découverte autonome d'un espace naturel; droits d'accès et accompagnement à confirmer." },
  "sidi-bouzid": { maximum: 5, basis: "Promenade autonome dans les espaces publics; visites guidées et consommations exclues." },
  "sbiba": { maximum: 5, basis: "Découverte autonome du village et de ses environs publics; excursions exclues." },
  "tamerza": { maximum: 8, basis: "Promenade autonome dans le paysage oasien; accès aux sites et accompagnement à confirmer." },
  "chebika": { maximum: 8, basis: "Promenade autonome dans le paysage de l'oasis; accès, guide et activités exclus." },
  "mides": { maximum: 8, basis: "Découverte autonome des paysages de montagne; accès local et accompagnement à confirmer." },
  "tozeur": { maximum: 5, basis: "Promenade autonome en ville; musées, sorties en oasis et consommations exclus." },
  "nefta": { maximum: 8, basis: "Découverte autonome des espaces publics de l'oasis; excursion et accompagnement exclus." },
  "degache": { maximum: 8, basis: "Promenade autonome dans le village et les espaces publics; visites agricoles exclues." },
  "metlaoui": { maximum: 8, basis: "Découverte autonome des paysages accessibles; excursion ferroviaire et transport exclus." },
  "ksar-ghilane": { maximum: 8, basis: "Découverte autonome de l'oasis; accès local et activités sahariennes à confirmer et exclus." },
  "chott-el-jerid": { maximum: 8, basis: "Arrêt autonome aux points accessibles; transport, excursion et activités exclus." },
  "matmata": { maximum: 8, basis: "Découverte autonome des espaces publics; accès aux maisons et sites privés à confirmer." },
  "tamezret": { maximum: 5, basis: "Promenade autonome dans les espaces publics du village; visites privées exclues." },
  "chenini": { maximum: 8, basis: "Découverte autonome du village et du paysage; accès aux espaces privés et guide exclus." },
  "douiret": { maximum: 8, basis: "Découverte autonome des espaces accessibles; accès local et accompagnement à confirmer." },
  "ksar-ouled-soltane": { maximum: 8, basis: "Visite autonome des espaces accessibles; ouverture et conditions d'accès à confirmer." },
  "ksar-haddada": { maximum: 8, basis: "Découverte autonome des espaces accessibles; ouverture et conditions d'accès à confirmer." },
  "guermessa": { maximum: 8, basis: "Promenade autonome dans le paysage et les vestiges accessibles; guide exclu." },
  "ghomrassen": { maximum: 5, basis: "Promenade autonome dans les espaces publics; excursions vers les environs exclues." },
  "tataouine": { maximum: 5, basis: "Découverte autonome de la ville; excursions vers les ksour et transport exclus." },
  "houmt-souk": { maximum: 5, basis: "Promenade autonome dans les espaces publics; musées, achats et sorties exclus." },
  "guellala": { maximum: 5, basis: "Découverte autonome du village; musée, ateliers et achats d'artisanat exclus." },
  "ajim": { maximum: 5, basis: "Promenade autonome dans les espaces publics du port; sorties en mer exclues." },
  "kerkennah": { maximum: 8, basis: "Découverte autonome des espaces publics de l'archipel; traversée, transport et sorties exclus." },
  "sabria": { maximum: 8, basis: "Découverte autonome du village et des espaces accessibles; sorties sahariennes exclues." },
  "jebil": { maximum: 8, basis: "Découverte autonome d'un espace naturel; autorisations, accès et accompagnement à confirmer." },
};

export default function DestinationEntryFees({
  placeSlug,
}: {
  placeSlug: string;
}) {
  const data = feesByPlace[placeSlug];
  const indicativeBudget = indicativeVisitBudgets[placeSlug];
  const listedTickets = data?.entries.map((fee) => fee.general) ?? [];
  const budgetMinimum = data ? Math.min(...listedTickets) : 0;
  const budgetMaximum = data
    ? Math.max(
        listedTickets.reduce((total, price) => total + price, 0),
        data.combinedTicket?.current ?? 0
      )
    : indicativeBudget?.maximum;

  return (
    <section className="place-details" aria-label="Tarifs d'entrée">
      <article className="inner-card">
        <p className="section-kicker">BUDGET & INFORMATIONS PRATIQUES</p>
        <h2>Tarifs et budget de visite</h2>

        {data ? (
          <>
            {data.entries.map((fee) => (
              <div
                key={fee.attraction}
                style={{
                  padding: "16px 0",
                  borderTop: "1px solid var(--line)",
                }}
              >
                <h3>{fee.attraction}</h3>
                <p style={{ color: "var(--muted)", fontSize: "12px" }}>
                  Catégorie {fee.category}
                </p>

                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
                    gap: "14px",
                    marginTop: "12px",
                  }}
                >
                  <div>
                    <span style={{ display: "block", fontSize: "12px", color: "var(--muted)" }}>
                      Visiteur étranger non-résident · par personne
                    </span>
                    <strong style={{ fontSize: "22px" }}>
                      {fee.general} TND
                    </strong>
                    {fee.general2027 !== undefined && (
                      <p style={{ fontSize: "12px", color: "var(--muted)" }}>
                        Dès le 1er janvier 2027 : {fee.general2027} TND
                      </p>
                    )}
                  </div>

                  <div>
                    <span style={{ display: "block", fontSize: "12px", color: "var(--muted)" }}>
                      Tunisien, résident ou visiteur maghrébin éligible · par personne
                    </span>
                    <strong style={{ fontSize: "22px" }}>
                      {fee.resident} TND
                    </strong>
                    <p style={{ fontSize: "12px", color: "var(--muted)" }}>
                      Sur présentation d’un justificatif.
                    </p>
                  </div>
                </div>
              </div>
            ))}

            {data.combinedTicket && (
              <div
                style={{
                  marginTop: "16px",
                  padding: "18px",
                  border: "1px solid var(--line)",
                  borderRadius: "12px",
                }}
              >
                <p className="section-kicker">BILLET COMBINÉ</p>
                <h3>{data.combinedTicket.label}</h3>
                <p>
                  Tarif général actuel :{" "}
                  <strong>{data.combinedTicket.current} TND</strong>
                </p>
                <p>
                  Dès le 1er janvier 2027 :{" "}
                  <strong>{data.combinedTicket.from2027} TND</strong>
                </p>
                <p style={{ fontSize: "12px", color: "var(--muted)" }}>
                  Le tarif préférentiel des résidents est fixé séparément
                  pour chaque site dans l’arrêté.
                </p>
              </div>
            )}

            {data.futureNote && (
              <p style={{ marginTop: "16px" }}>
                <strong>Évolution prévue :</strong> {data.futureNote}
              </p>
            )}
          </>
        ) : (
          <>
            <h3>Tarif à vérifier</h3>
            <p>
              Aucun tarif précis n’est indiqué ici pour cette destination.
              Vérifiez les éventuels frais d’accès auprès du site ou du
              prestataire. L’absence de tarif affiché ne signifie pas
              que l’accès est gratuit.
            </p>
            <p style={{ color: "var(--muted)", fontSize: "13px" }}>
              Pensez aussi aux dépenses éventuelles liées au transport,
              à l’accompagnement, aux activités nautiques ou terrestres,
              à la restauration et à l’hébergement. Elles ne constituent
              pas un droit d’entrée officiel.
            </p>
          </>
        )}

        <p>
          <strong>
            Budget de visite par personne :{" "}
            {data
              ? `${budgetMinimum}–${budgetMaximum} TND`
              : indicativeBudget
                ? `0–${indicativeBudget.maximum} TND (prix indicatif)`
                : "à vérifier"}
          </strong>
        </p>
        {data ? (
          <p>
            Pour un visiteur étranger non-résident, selon le nombre de billets
            listés achetés. Il s’agit des droits d’entrée officiels uniquement;
            transport, repas, hébergement et activités supplémentaires ne sont
            pas inclus.
          </p>
        ) : indicativeBudget ? (
          <>
            <p>
              <strong>Entrée : tarif à vérifier.</strong> Cette fourchette
              indicative décrit un scénario de visite autonome, sans activité
              payante; elle ne confirme pas la gratuité et ne remplace pas un
              tarif d’accès local.
            </p>
            <p>{indicativeBudget.basis}</p>
            <p>
              Prix des activités payantes : non vérifié et non inclus. Demandez
              le tarif en TND et ce qu’il comprend avant de réserver.
            </p>
            <p>
              La fourchette ne comprend ni transport, ni repas, ni hébergement.
            </p>
          </>
        ) : null}
        <p style={{ color: "var(--muted)", fontSize: "12px" }}>
          Recherche effectuée le 1er décembre 2026. Pour les destinations sans
          billet officiel listé, la borne de l’estimation reprend uniquement
          comme repère les catégories E (5 TND) et D (8 TND) de l’arrêté JORT
          n° 34 du 31 mars 2026; ce repère n’établit pas le tarif du lieu ni
          celui d’une activité.
        </p>

        <div
          style={{
            marginTop: "20px",
            paddingTop: "16px",
            borderTop: "1px solid var(--line)",
            fontSize: "13px",
            lineHeight: 1.8,
          }}
        >
          <p>
            <strong>Autres réductions et gratuités :</strong> tarif de 2 TND
            pour certaines catégories d’élèves, d’étudiants et d’enfants
            sous conditions. Réduction de 50 % pour certains enseignants,
            journalistes et Tunisiens de plus de 62 ans, sur justificatif.
          </p>
          <p>
            L’entrée est gratuite pour les Tunisiens et les résidents
            étrangers en Tunisie le premier dimanche du mois, les jours
            fériés, le 18 avril et le 18 mai. D’autres catégories bénéficient
            également de la gratuité sous conditions.
          </p>
          <p>
            Les droits d’entrée incluent la photographie à usage personnel
            et non commercial.
          </p>
          <p style={{ color: "var(--muted)", fontSize: "12px" }}>
            Une majoration annuelle de 5 % s’applique à l’ensemble des droits
            à partir du 1er janvier 2028, avec arrondi au dinar supérieur.
          </p>
          <p style={{ color: "var(--muted)", fontSize: "12px" }}>
            Source : arrêté conjoint du 27 mars 2026, JORT n° 34 du
            31 mars 2026, pages 617–619. Vérifiez toujours le tarif avant
            votre visite.{" "}
            <a
              href="https://jort.tn/view/journal-officiel/fr/2026/034/arrete-conjoint-2026-03-27-fixation-droits-entree-musees-monuments-historiques-sites/"
              target="_blank"
              rel="noreferrer"
            >
              Consulter le texte officiel
            </a>
          </p>
        </div>
      </article>
    </section>
  );
}