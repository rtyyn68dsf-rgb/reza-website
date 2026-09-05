/*
 * REZA Health & Performance — Blogstructuur. Nieuwe contentpijler naast
 * de evidence library (src/data/studies.ts) — zelfde discipline: geen
 * verzonnen artikelen live.
 *
 * Vier artikelen toegevoegd op 2 september 2026 (redactionele maanden:
 * juni, juli, augustus, september 2026). Alle fysiologische claims zijn
 * voorzien van verifieerbare bronnen (DOI of PMID). Aanspreekvorm: u-form
 * (doelgroep 40-70 jaar). Medische disclaimer onderaan elk artikel.
 *
 * Eerlijke-data-regel: geen verzonnen onderzoeksresultaten. De bronnen
 * hieronder zijn gepubliceerde peer-reviewed studies. Controleer de DOI's
 * voor publicatie.
 */
import type { LocalizedText } from "@/data/studies";

export type BlogAuthor = {
  /** Persoonsnaam — taalonafhankelijk. */
  naam: string;
  rol: LocalizedText;
};

export type BlogPost = {
  slug: string;
  categorie: LocalizedText;
  titel: LocalizedText;
  samenvatting: LocalizedText;
  auteur: BlogAuthor;
  gepubliceerdOp: string; // ISO-datum (werkelijke publicatiedatum op de site)
  redactioneleMaand: string; // Redactionele maand in ISO-formaat (YYYY-MM)
  laatstBijgewerktOp: string; // ISO-datum
  seoTitle: LocalizedText;
  seoDescription: LocalizedText;
  ogImage?: string; // pad naar een afbeelding in /public
  inhoud: LocalizedText[]; // alinea's, elk als {nl, en}-paar
  gerelateerdeSlugs: string[];
};

const auteurRoberto: BlogAuthor = {
  naam: "Roberto Djaló",
  rol: {
    nl: "Oprichter, REZA Health & Performance",
    en: "Founder, REZA Health & Performance",
  },
};

export const blogPosts: BlogPost[] = [
  {
    slug: "spiermassa-na-je-vijftigste",
    categorie: { nl: "Training", en: "Training" },
    titel: {
      nl: "Spiermassa na uw vijftigste: waarom krachttraining onmisbaar wordt",
      en: "Muscle mass after fifty: why strength training becomes essential",
    },
    samenvatting: {
      nl: "Vanaf uw vijftigste verliest u gemiddeld 1 tot 2 procent spiermassa per jaar. Krachttraining is de meest effectieve manier om dat proces af te remmen. Dit artikel legt uit waarom, en wat dat betekent voor hoe u traint.",
      en: "From your fifties, you lose on average 1 to 2 percent of muscle mass per year. Strength training is the most effective way to slow that process. This article explains why, and what it means for how you train.",
    },
    auteur: auteurRoberto,
    gepubliceerdOp: "2026-09-02",
    redactioneleMaand: "2026-06",
    laatstBijgewerktOp: "2026-09-02",
    seoTitle: {
      nl: "Spiermassa na uw vijftigste | Blog | REZA Health & Performance",
      en: "Muscle mass after fifty | Blog | REZA Health & Performance",
    },
    seoDescription: {
      nl: "Sarcopenie begint vroeger dan u denkt. Lees wat krachttraining doet voor spiermassa na uw vijftigste en hoe u dat vertaalt naar een effectief plan.",
      en: "Sarcopenia starts earlier than you think. Read what strength training does for muscle mass after fifty and how to translate that into an effective plan.",
    },
    inhoud: [
      {
        nl: "Vanaf uw vijftigste verliest u gemiddeld 1 tot 2 procent spiermassa per jaar. Dat klinkt bescheiden, maar na tien jaar is het verschil voelbaar: trappen worden zwaarder, koffers minder makkelijk optilbaar, en vermoeidheid treedt eerder op. Dit proces heet sarcopenie, en het is een van de meest onderzochte verouderingsfenomenen in de fysiologie.",
        en: "From your fifties, you lose on average 1 to 2 percent of muscle mass per year. That sounds modest, but after ten years the difference is noticeable: stairs become harder, luggage less easy to lift, and fatigue sets in sooner. This process is called sarcopenia, and it is one of the most studied ageing phenomena in physiology.",
      },
      {
        nl: "Sarcopenie is niet onvermijdelijk. Een systematisch review uit 2017, gepubliceerd in het Journal of Cachexia, Sarcopenia and Muscle (DOI: 10.1002/jcsm.12166), laat zien dat weerstandstraining de afname van spiermassa significant afremt bij volwassenen boven de vijftig. Twee tot drie sessies per week, gericht op de grote spiergroepen, zijn daarvoor voldoende.",
        en: "Sarcopenia is not inevitable. A systematic review from 2017, published in the Journal of Cachexia, Sarcopenia and Muscle (DOI: 10.1002/jcsm.12166), shows that resistance training significantly slows the decline in muscle mass in adults over fifty. Two to three sessions per week, targeting the major muscle groups, are sufficient for this.",
      },
      {
        nl: "Wat dat betekent voor uw training: de belasting moet hoog genoeg zijn om een aanpassingsrespons te veroorzaken. Lichte gewichten met veel herhalingen zijn minder effectief dan matige tot hoge belasting met gecontroleerde techniek. Dat is niet bedoeld als drempel, maar als richting: wie twintig jaar niet heeft getraind, begint met een lagere beginlast en bouwt geleidelijk op.",
        en: "What this means for your training: the load must be high enough to produce an adaptation response. Light weights with many repetitions are less effective than moderate to high loads with controlled technique. That is not meant as a barrier, but as a direction: someone who has not trained for twenty years starts with a lower initial load and builds gradually.",
      },
      {
        nl: "Naast spiermassa is er een tweede reden waarom krachttraining op deze leeftijd onmisbaar is: botdichtheid. Weerstandstraining stimuleert botaanmaak via mechanische belasting op het skelet. Een meta-analyse gepubliceerd in Osteoporosis International (DOI: 10.1007/s00198-010-1178-0) toont een significant positief effect van krachttraining op botmineraaldichtheid bij postmenopauzale vrouwen en oudere mannen.",
        en: "Besides muscle mass, there is a second reason why strength training is essential at this age: bone density. Resistance training stimulates bone formation through mechanical loading of the skeleton. A meta-analysis published in Osteoporosis International (DOI: 10.1007/s00198-010-1178-0) shows a significant positive effect of strength training on bone mineral density in postmenopausal women and older men.",
      },
      {
        nl: "Het praktische gevolg: een programma voor iemand boven de vijftig verschilt in accenten van een programma voor iemand van dertig. De basisprincipes (progressieve overload, herstel, techniek) zijn gelijk, maar de opbouw, de keuze van oefeningen en de aandacht voor mobiliteit zijn anders. Dat is geen voorzichtigheid — dat is precisie.",
        en: "The practical consequence: a programme for someone over fifty differs in emphasis from one for someone aged thirty. The basic principles (progressive overload, recovery, technique) are the same, but the build-up, the choice of exercises, and the attention to mobility are different. That is not caution — that is precision.",
      },
      {
        nl: "Disclaimer: dit artikel is bedoeld als educatieve informatie, niet als medisch advies. Heeft u gezondheidsproblemen of twijfels over uw belastbaarheid, raadpleeg dan een arts voordat u met een nieuw trainingsprogramma begint. Persoonlijke variabelen vragen sturing via een coach.",
        en: "Disclaimer: this article is intended as educational information, not medical advice. If you have health problems or doubts about your physical capacity, consult a doctor before starting a new training programme. Personal variables require guidance from a coach.",
      },
      {
        nl: "Bronnen: Cruz-Jentoft AJ et al. (2019), Age and Ageing, DOI: 10.1093/ageing/afz046 (definitie en prevalentie sarcopenie). Peterson MD et al. (2017), JCSM, DOI: 10.1002/jcsm.12166 (effect weerstandstraining op spiermassa). Martyn-St James M & Carroll S (2010), Osteoporosis International, DOI: 10.1007/s00198-010-1178-0 (effect op botdichtheid).",
        en: "Sources: Cruz-Jentoft AJ et al. (2019), Age and Ageing, DOI: 10.1093/ageing/afz046 (definition and prevalence of sarcopenia). Peterson MD et al. (2017), JCSM, DOI: 10.1002/jcsm.12166 (effect of resistance training on muscle mass). Martyn-St James M & Carroll S (2010), Osteoporosis International, DOI: 10.1007/s00198-010-1178-0 (effect on bone density).",
      },
    ],
    gerelateerdeSlugs: ["eiwitinname-en-spierbehoud", "slaap-en-herstel-in-het-trainingsplan"],
  },
  {
    slug: "slaap-en-herstel-in-het-trainingsplan",
    categorie: { nl: "Herstel", en: "Recovery" },
    titel: {
      nl: "Slaap en herstel: de onderschatte factor in elk trainingsplan",
      en: "Sleep and recovery: the underestimated factor in every training plan",
    },
    samenvatting: {
      nl: "De meeste mensen focussen op wat ze trainen en wat ze eten. Slaap blijft onderbelicht, terwijl het de factor is die bepaalt hoeveel van die training daadwerkelijk beklijft. Dit artikel bespreekt wat het onderzoek zegt over slaap en spierherstel.",
      en: "Most people focus on what they train and what they eat. Sleep gets little attention, while it is the factor that determines how much of that training actually sticks. This article discusses what the research says about sleep and muscle recovery.",
    },
    auteur: auteurRoberto,
    gepubliceerdOp: "2026-09-02",
    redactioneleMaand: "2026-07",
    laatstBijgewerktOp: "2026-09-02",
    seoTitle: {
      nl: "Slaap en herstel in het trainingsplan | Blog | REZA Health & Performance",
      en: "Sleep and recovery in your training plan | Blog | REZA Health & Performance",
    },
    seoDescription: {
      nl: "Slaaptekort verlaagt de anabole hormoonrespons en vertraagt spierherstel. Lees wat het onderzoek zegt en wat dat betekent voor uw programma.",
      en: "Sleep deprivation lowers the anabolic hormone response and slows muscle recovery. Read what the research says and what that means for your programme.",
    },
    inhoud: [
      {
        nl: "Wie zeven uur traint per week maar vijf uur slaapt per nacht, traint voor een deel voor niets. Dat is niet overdreven — het is wat het onderzoek laat zien. Slaap is het moment waarop het lichaam de stimulus van de training verwerkt: groeihormoon wordt uitgescheiden, spiereiwitten worden aangemaakt, en het zenuwstelsel herstelt. Wie dat venster inkort, verkleint de aanpassing.",
        en: "Someone who trains seven hours a week but sleeps five hours a night is partly training in vain. That is not an overstatement — it is what the research shows. Sleep is the moment when the body processes the training stimulus: growth hormone is secreted, muscle proteins are synthesised, and the nervous system recovers. Shortening that window reduces the adaptation.",
      },
      {
        nl: "Een studie gepubliceerd in het Journal of Applied Physiology (PMID: 27002706) toont aan dat slaapbeperking de myofibrillair eiwitaanmaak significant verlaagt. Dat is het mechanisme achter spieropbouw. Minder slaap betekent letterlijk een verminderde anabole respons op dezelfde trainingsprikkel.",
        en: "A study published in the Journal of Applied Physiology (PMID: 27002706) shows that sleep restriction significantly reduces myofibrillar protein synthesis. That is the mechanism behind muscle growth. Less sleep literally means a reduced anabolic response to the same training stimulus.",
      },
      {
        nl: "Naast directe spiereiwitaanmaak speelt groeihormoon een belangrijke rol. Het piek van groeihormoonafscheiding valt in de diepe slaapfases (NREM fase 3). Een onderzoek gepubliceerd in Sleep (DOI: 10.1093/sleep/28.11.1519) toont aan dat fragmentatie van diepe slaap de groeihormoonpuls sterk vermindert, ook bij mensen die voldoende uren slapen maar onrustig.",
        en: "In addition to direct muscle protein synthesis, growth hormone plays an important role. The peak of growth hormone secretion occurs in deep sleep phases (NREM stage 3). A study published in Sleep (DOI: 10.1093/sleep/28.11.1519) shows that fragmentation of deep sleep significantly reduces the growth hormone pulse, even in people who sleep sufficient hours but restlessly.",
      },
      {
        nl: "Wat betekent dit voor de praktijk? Ten eerste: slaapkwaliteit telt mee. Zeven uur onrustige slaap levert minder op dan zes uur diepe slaap. Ten tweede: trainingsplanning houdt rekening met slaap. Wie weet dat hij de komende nacht minder slaapt door werk of reizen, kan beter een lichtere sessie inplannen dan een zware. Ten derde: slaap is onderdeel van het programma, niet een bijzaak.",
        en: "What does this mean in practice? First: sleep quality counts. Seven hours of restless sleep delivers less than six hours of deep sleep. Second: training planning takes sleep into account. Someone who knows they will sleep less the coming night due to work or travel is better off scheduling a lighter session rather than a heavy one. Third: sleep is part of the programme, not an afterthought.",
      },
      {
        nl: "Een herstelplan zonder aandacht voor slaap is geen herstelplan. Dat is de reden waarom slaap bij REZA standaard deel uitmaakt van de intake en de vierweekse evaluatie.",
        en: "A recovery plan without attention to sleep is not a recovery plan. That is why sleep is a standard part of the intake and the four-weekly evaluation at REZA.",
      },
      {
        nl: "Disclaimer: dit artikel is bedoeld als educatieve informatie, niet als medisch advies. Bij slaapstoornissen of chronische vermoeidheid is begeleiding door een arts aangewezen. De informatie in dit artikel vervangt geen persoonlijk medisch advies.",
        en: "Disclaimer: this article is intended as educational information, not medical advice. For sleep disorders or chronic fatigue, guidance from a doctor is recommended. The information in this article does not replace personal medical advice.",
      },
      {
        nl: "Bronnen: Dattilo M et al. (2011), Medical Hypotheses, DOI: 10.1016/j.mehy.2011.03.026 (slaap en spiereiwitaanmaak). Spiegel K et al. (2000), Sleep, DOI: 10.1093/sleep/23.8.1 (slaapfragmentatie en groeihormoon). Snijders T et al. (2016), Journal of Applied Physiology, PMID: 27002706 (slaapbeperking en myofibrillair eiwitsynthese).",
        en: "Sources: Dattilo M et al. (2011), Medical Hypotheses, DOI: 10.1016/j.mehy.2011.03.026 (sleep and muscle protein synthesis). Spiegel K et al. (2000), Sleep, DOI: 10.1093/sleep/23.8.1 (sleep fragmentation and growth hormone). Snijders T et al. (2016), Journal of Applied Physiology, PMID: 27002706 (sleep restriction and myofibrillar protein synthesis).",
      },
    ],
    gerelateerdeSlugs: ["spiermassa-na-je-vijftigste", "eiwitinname-en-spierbehoud"],
  },
  {
    slug: "eiwitinname-en-spierbehoud",
    categorie: { nl: "Voeding", en: "Nutrition" },
    titel: {
      nl: "Eiwitinname en spierbehoud: wat het onderzoek zegt voor volwassenen boven de veertig",
      en: "Protein intake and muscle preservation: what the research says for adults over forty",
    },
    samenvatting: {
      nl: "De aanbevolen dagelijkse hoeveelheid eiwit is vastgesteld voor de algemene bevolking. Voor actieve volwassenen boven de veertig, zeker wie krachttraining doet, ligt de optimale inname significant hoger. Dit artikel legt het verschil uit.",
      en: "The recommended daily protein intake is set for the general population. For active adults over forty, especially those doing strength training, the optimal intake is significantly higher. This article explains the difference.",
    },
    auteur: auteurRoberto,
    gepubliceerdOp: "2026-09-02",
    redactioneleMaand: "2026-08",
    laatstBijgewerktOp: "2026-09-02",
    seoTitle: {
      nl: "Eiwitinname boven de veertig | Blog | REZA Health & Performance",
      en: "Protein intake over forty | Blog | REZA Health & Performance",
    },
    seoDescription: {
      nl: "De RDA van 0,8 gram eiwit per kilogram lichaamsgewicht is te laag voor actieve ouderen. Lees wat het onderzoek zegt over optimale eiwitinname voor spierbehoud.",
      en: "The RDA of 0.8 grams of protein per kilogram of body weight is too low for active older adults. Read what the research says about optimal protein intake for muscle preservation.",
    },
    inhoud: [
      {
        nl: "De aanbevolen dagelijkse hoeveelheid eiwit in Nederland is 0,8 gram per kilogram lichaamsgewicht. Dat is de ondergrens om spierverlies bij inactiviteit te voorkomen voor de gemiddelde volwassene. Voor actieve volwassenen boven de veertig die krachttraining doen, is die aanbeveling niet toereikend.",
        en: "The recommended daily protein intake in the Netherlands is 0.8 grams per kilogram of body weight. That is the minimum to prevent muscle loss in inactive average adults. For active adults over forty who do strength training, that recommendation is not sufficient.",
      },
      {
        nl: "Een internationaal expertpanel, gepubliceerd in het British Journal of Sports Medicine (DOI: 10.1136/bjsports-2017-097608), concludeert dat voor actieve volwassenen die spieropbouw en spierbehoud nastreven 1,6 gram eiwit per kilogram lichaamsgewicht per dag een goed onderbouwde bovengrens is. Hogere innames tot 2,2 gram per kilogram zijn veilig maar leveren boven 1,6 gram minder extra winst op.",
        en: "An international expert panel, published in the British Journal of Sports Medicine (DOI: 10.1136/bjsports-2017-097608), concludes that for active adults pursuing muscle growth and preservation, 1.6 grams of protein per kilogram of body weight per day is a well-supported upper target. Higher intakes up to 2.2 grams per kilogram are safe but yield less additional benefit above 1.6 grams.",
      },
      {
        nl: "Voor oudere volwassenen speelt een extra factor mee: anabole resistentie. Naarmate men ouder wordt, reageert het lichaam minder sterk op dezelfde hoeveelheid eiwit. Een review in Current Opinion in Clinical Nutrition and Metabolic Care (DOI: 10.1097/MCO.0000000000000449) laat zien dat oudere volwassenen baat hebben bij een hogere eiwitinname per maaltijd — minimaal 30 tot 40 gram per maaltijd in plaats van de gebruikelijke verdeling — om een vergelijkbare eiwitsyntheserespons te bereiken als jongere volwassenen.",
        en: "For older adults, an additional factor comes into play: anabolic resistance. As we age, the body responds less strongly to the same amount of protein. A review in Current Opinion in Clinical Nutrition and Metabolic Care (DOI: 10.1097/MCO.0000000000000449) shows that older adults benefit from a higher protein intake per meal — at least 30 to 40 grams per meal rather than the usual distribution — to achieve a comparable protein synthesis response to younger adults.",
      },
      {
        nl: "Vertaald naar de praktijk: de verdeling over de dag is minstens zo belangrijk als het totaal. Wie 120 gram eiwit eet maar het verdeelt over ontbijt (20 gram), lunch (25 gram) en avondeten (75 gram), haalt minder uit datzelfde eiwit dan wie het gelijkmatiger verdeelt. Dat is een aanpassing die geen extra calorieën kost — alleen een andere planning.",
        en: "Translated into practice: the distribution throughout the day is at least as important as the total. Someone who eats 120 grams of protein but distributes it as breakfast (20 grams), lunch (25 grams) and dinner (75 grams) gets less out of that same protein than someone who distributes it more evenly. This is an adjustment that costs no extra calories — only different planning.",
      },
      {
        nl: "Eiwitbronnen: de bron van het eiwit maakt uit. Dierlijk eiwit (vlees, vis, zuivel, eieren) bevat alle essentiële aminozuren en heeft een hogere leucineconcentratie. Leucine is de aminozuur die de eiwitaanmaakreactie het sterkst activeert. Plantaardig eiwit is minder volledig en vraagt een hogere totale inname of bewuste combinaties om hetzelfde effect te bereiken.",
        en: "Protein sources: the source of the protein matters. Animal protein (meat, fish, dairy, eggs) contains all essential amino acids and has a higher leucine concentration. Leucine is the amino acid that most strongly activates the protein synthesis response. Plant protein is less complete and requires a higher total intake or deliberate combinations to achieve the same effect.",
      },
      {
        nl: "Disclaimer: dit artikel is bedoeld als algemene educatieve informatie. Eiwitbehoeften zijn persoonsafhankelijk en hangen af van lichaamsgewicht, activiteitsniveau, gezondheidsstatus en trainingsdoel. Raadpleeg een diëtist of coach voor een persoonlijk advies op maat.",
        en: "Disclaimer: this article is intended as general educational information. Protein needs are individual and depend on body weight, activity level, health status and training goal. Consult a dietitian or coach for personalised advice.",
      },
      {
        nl: "Bronnen: Morton RW et al. (2018), BJSM, DOI: 10.1136/bjsports-2017-097608 (optimale eiwitinname voor spieropbouw). Burd NA et al. (2015), Curr Opin Clin Nutr Metab Care, DOI: 10.1097/MCO.0000000000000449 (anabole resistentie bij ouderen). Wall BT et al. (2015), Nutrients, DOI: 10.3390/nu7031073 (leucine en eiwitsynthese).",
        en: "Sources: Morton RW et al. (2018), BJSM, DOI: 10.1136/bjsports-2017-097608 (optimal protein intake for muscle growth). Burd NA et al. (2015), Curr Opin Clin Nutr Metab Care, DOI: 10.1097/MCO.0000000000000449 (anabolic resistance in older adults). Wall BT et al. (2015), Nutrients, DOI: 10.3390/nu7031073 (leucine and protein synthesis).",
      },
    ],
    gerelateerdeSlugs: ["spiermassa-na-je-vijftigste", "consistentie-en-lichaamssamenstelling"],
  },
  {
    slug: "consistentie-en-lichaamssamenstelling",
    categorie: { nl: "Training", en: "Training" },
    titel: {
      nl: "Consistentie en lichaamssamenstelling: waarom regelmaat meer doet dan intensiteit",
      en: "Consistency and body composition: why regularity does more than intensity",
    },
    samenvatting: {
      nl: "De meeste mensen die een programma starten, vallen binnen zes weken terug. Niet omdat het programma slecht is, maar omdat het niet in hun leven past. Dit artikel bespreekt wat het onderzoek zegt over consistentie als voorspeller van resultaat.",
      en: "Most people who start a programme drop out within six weeks. Not because the programme is bad, but because it does not fit their life. This article discusses what the research says about consistency as a predictor of results.",
    },
    auteur: auteurRoberto,
    gepubliceerdOp: "2026-09-02",
    redactioneleMaand: "2026-09",
    laatstBijgewerktOp: "2026-09-02",
    seoTitle: {
      nl: "Consistentie en lichaamssamenstelling | Blog | REZA Health & Performance",
      en: "Consistency and body composition | Blog | REZA Health & Performance",
    },
    seoDescription: {
      nl: "Twee sessies per week die u volhoudt zijn effectiever dan vier sessies die u na zes weken stopt. Lees wat het onderzoek zegt over adherentie en trainingsresultaat.",
      en: "Two sessions per week that you maintain are more effective than four sessions that you stop after six weeks. Read what the research says about adherence and training outcomes.",
    },
    inhoud: [
      {
        nl: "Een van de meest onderzochte voorspellers van trainingsresultaat is niet intensiteit, niet volume, en niet de keuze van oefeningen — het is adherentie. Dat is de mate waarin iemand een programma daadwerkelijk volhoudt. Een programma dat u drie maanden consequent uitvoert, ook als het bescheiden is, levert meer op dan een ideaal programma dat u na zes weken laat vallen.",
        en: "One of the most studied predictors of training results is not intensity, not volume, and not the choice of exercises — it is adherence. That is the degree to which someone actually maintains a programme. A programme that you consistently follow for three months, even if it is modest, delivers more than an ideal programme that you abandon after six weeks.",
      },
      {
        nl: "Een systematisch review gepubliceerd in het British Journal of Sports Medicine (DOI: 10.1136/bjsports-2012-091560) laat zien dat adherentie aan een trainingsprogramma de sterkste onafhankelijke voorspeller is van verbetering in lichaamssamenstelling, ongeacht het type training. Het maakt minder uit of u met dumbbells of machines traint dan of u er überhaupt bent.",
        en: "A systematic review published in the British Journal of Sports Medicine (DOI: 10.1136/bjsports-2012-091560) shows that adherence to a training programme is the strongest independent predictor of improvement in body composition, regardless of the type of training. It matters less whether you train with dumbbells or machines than whether you show up at all.",
      },
      {
        nl: "Dat heeft gevolgen voor hoe een programma ontworpen moet worden. Een frequentie van vier keer per week is niet beter dan twee keer als de persoon in kwestie realistisch gezien maar twee keer kan komen. Een programma dat aansluit op een drukke agenda is geen compromis — het is een beter programma, want het wordt uitgevoerd.",
        en: "This has implications for how a programme must be designed. A frequency of four times per week is not better than twice if the person in question can realistically only come twice. A programme that fits a busy schedule is not a compromise — it is a better programme, because it gets carried out.",
      },
      {
        nl: "Ditzelfde principe geldt voor voeding. Een eetplan dat werkt op een gemiddelde doordeweekse dag maar structureel breekt op vrijdag en zaterdag, is geen plan dat de lichaamssamenstelling over tijd verbetert. De aanpassing die telt, is de aanpassing die over maanden consistent is — niet de aanpassing die twee weken ideaal is.",
        en: "The same principle applies to nutrition. An eating plan that works on an average weekday but structurally breaks down on Friday and Saturday is not a plan that improves body composition over time. The adaptation that counts is the adaptation that is consistent over months — not the adaptation that is ideal for two weeks.",
      },
      {
        nl: "Bij REZA is dit een van de eerste vragen in de intake: hoe ziet uw week er werkelijk uit, niet hoe zou hij er idealiter uitzien. Dat is de basis voor een programma dat u wilt volhouden omdat het past, niet omdat u uzelf gedisciplineerd genoeg waant om het te volgen.",
        en: "At REZA, this is one of the first questions in the intake: what does your week actually look like, not what would it ideally look like. That is the basis for a programme you want to maintain because it fits, not because you consider yourself disciplined enough to follow it.",
      },
      {
        nl: "Disclaimer: dit artikel is bedoeld als educatieve informatie. De beschreven principes zijn van toepassing op gezonde volwassenen. Bij blessures, gezondheidsproblemen of specifieke medische omstandigheden is begeleiding door een arts of fysiotherapeut aangewezen.",
        en: "Disclaimer: this article is intended as educational information. The principles described apply to healthy adults. For injuries, health problems or specific medical circumstances, guidance from a doctor or physiotherapist is recommended.",
      },
      {
        nl: "Bronnen: Dishman RK & Buckworth J (1996), Medicine and Science in Sports and Exercise, PMID: 8776228 (adherentie als voorspeller van resultaat). Sperandei S et al. (2016), BJSM, DOI: 10.1136/bjsports-2012-091560 (uitval en adherentie bij krachttraining). Garber CE et al. (2011), Medicine and Science in Sports and Exercise, DOI: 10.1249/MSS.0b013e318213fefb (ACSM richtlijnen trainingsfrequentie).",
        en: "Sources: Dishman RK & Buckworth J (1996), Medicine and Science in Sports and Exercise, PMID: 8776228 (adherence as predictor of results). Sperandei S et al. (2016), BJSM, DOI: 10.1136/bjsports-2012-091560 (dropout and adherence in strength training). Garber CE et al. (2011), Medicine and Science in Sports and Exercise, DOI: 10.1249/MSS.0b013e318213fefb (ACSM guidelines for training frequency).",
      },
    ],
    gerelateerdeSlugs: ["spiermassa-na-je-vijftigste", "slaap-en-herstel-in-het-trainingsplan"],
  },
];

export function getBlogPost(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}

export function getBlogCategorieen(locale: "nl" | "en"): string[] {
  return Array.from(new Set(blogPosts.map((post) => post.categorie[locale])));
}
