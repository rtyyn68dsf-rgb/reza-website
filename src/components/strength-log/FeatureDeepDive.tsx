import { Card } from "@/components/ui/Card";
import { DumbbellIcon, EditPencilIcon, FootprintsIcon, MessageSquareIcon, ShieldCheckIcon, UtensilsIcon } from "./Icons";

export function FeatureDeepDive() {
  const features = [
    {
      icon: DumbbellIcon,
      status: "Actueel in bèta",
      statusType: "beta",
      title: "1. Trainingen registreren & voortgang bewaken",
      description:
        "Volledig overzicht van sets, herhalingen, gewichten en RPE per sessie. De app berekent automatisch de progressieve overbelasting en signaleert wanneer u klaar bent voor gewichtsverhoging.",
    },
    {
      icon: FootprintsIcon,
      status: "Actueel in bèta / Native gepland",
      statusType: "beta",
      title: "2. Wandelingen & dagelijkse activiteit",
      description:
        "Houd wandelingen en actieve herstelsessies nauwkeurig bij. In de huidige webversie registreert u actieve sessies; continue achtergrondmeting en synchronisatie met Apple Health/Google Health Connect volgen per 1 januari 2027.",
    },
    {
      icon: UtensilsIcon,
      status: "Vooruitblik • Concept",
      statusType: "concept",
      title: "3. Maaltijdbriefing met voedingsfoto",
      description:
        "Maak een foto van uw bord. De app geeft een indicatieve schatting van calorieën en macronutriënten met een expliciete onzekerheidsbandbreedte. Geen medisch dieetadvies, maar een praktisch handvat voor bewustwording.",
    },
    {
      icon: EditPencilIcon,
      status: "Vooruitblik • Concept",
      statusType: "concept",
      title: "4. Porties en herkenningsfouten zelf corrigeren",
      description:
        "U houdt te allen tijde de regie: pas herkende ingrediënten of grammages eenvoudig aan en voeg contextstempels toe (thuis, werk, sociaal). Uw coach ontvangt uitsluitend gecontroleerde data.",
    },
    {
      icon: MessageSquareIcon,
      status: "Actueel in bèta",
      statusType: "beta",
      title: "5. Voeding & training bespreken met uw coach",
      description:
        "Geen anonieme chatbot. Uw eigen vaste REZA-coach bekijkt uw weekpatroon en geeft persoonlijke feedback op basis van uw herstelscore, agenda en doelen.",
    },
    {
      icon: ShieldCheckIcon,
      status: "Actueel in bèta",
      statusType: "beta",
      title: "6. Veilig meekijken met passende toestemming",
      description:
        "Inzage door de coach verloopt strikt op basis van uw uitdrukkelijke AVG Art. 9 toestemming. Interne coachnotities blijven gescheiden; alleen wederzijds afgestemde feedback wordt in uw scherm getoond.",
    },
  ];

  return (
    <div className="space-y-6">
      <div className="text-left">
        <h2 className="!text-xl sm:!text-2xl font-normal text-foreground">
          Samenhangende ervaring rond kracht, beweging en voeding
        </h2>
        <p className="mt-2 text-sm sm:text-base text-muted-foreground max-w-3xl">
          De REZA Begeleidingsapp is ontworpen rond zes vaste principes. We onderscheiden daarbij nauwkeurig
          wat vandaag al in bèta draait van wat als vooruitblik gepland staat voor de lancering op 1 januari 2027.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-4">
        {features.map((feat, idx) => {
          const Icon = feat.icon;
          return (
            <Card key={idx} className="flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex h-8 w-8 items-center justify-center rounded bg-gold/10 text-gold">
                    <Icon className="h-4 w-4" />
                  </div>
                  <span
                    className={`text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded border ${
                      feat.statusType === "beta"
                        ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/30"
                        : "bg-amber-500/10 text-amber-300 border-amber-500/30"
                    }`}
                  >
                    {feat.status}
                  </span>
                </div>
                <h3 className="!text-base font-semibold text-foreground">{feat.title}</h3>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  {feat.description}
                </p>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
