import Link from 'next/link';
import AuteurRegel from '@/components/AuteurRegel';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import RevealObserver from '@/components/RevealObserver';
import ArticleSchema from '@/components/ArticleSchema';
import BreadcrumbSchema from '@/components/BreadcrumbSchema';
import KortAntwoord from '@/components/KortAntwoord';
import FaqSchema from '@/components/FaqSchema';
import TussenCta from '@/components/TussenCta';

export const metadata = {
  alternates: { canonical: '/kennisbank/water-met-citroen' },
  title: "Is water met citroen gezond? Wat klopt er wel en niet",
  description:
    "Is water met citroen gezond? Wat het wel doet, welke claims niet kloppen, wat het zuur met je tanden doet en hoe je het het beste drinkt.",
  openGraph: {
    title: "Is water met citroen gezond? Wat klopt er wel en niet",
    description: "Water met citroen: wat voedingsdeskundigen erover zeggen, welke claims (detox, afvallen, ontzuren) niet kloppen en hoe je je tanden beschermt.",
    url: 'https://www.water-zuivering.nl/kennisbank/water-met-citroen',
    images: ['/assets/img/glas-water.webp'],
  },
};

const FAQ = [
  ['Is elke dag water met citroen drinken gezond?', 'Ja, als onderdeel van genoeg water drinken. Let wel op je tanden: drink het in één keer, spoel na met water en poets niet direct erna.'],
  ['Is warm water met citroen gezonder dan koud?', 'Nee. Warm water maakt het zuur juist schadelijker voor je tanden, en een deel van de vitamine C gaat verloren.'],
  ['Val je af van water met citroen?', 'Niet door de citroen zelf. Drink je het in plaats van frisdrank of sap, dan krijg je wel minder suiker en calorieën binnen.'],
  ['Ontgift water met citroen je lichaam?', 'Nee. Daar is geen bewijs voor. Je lever en nieren ruimen afvalstoffen zelf op.'],
  ['Is citroenwater slecht voor je tanden?', 'Het citroenzuur kan je tandglazuur aantasten als je het vaak en langzaam drinkt. Met een rietje, naspoelen met water en wachten met poetsen beperk je dat.'],
  ['Hoeveel citroen doe je in water?', 'Een paar schijfjes of een scheutje sap per glas is genoeg. Voor een liter is een halve citroen ruim voldoende.'],
  ['Hoort water met citroen in de Schijf van Vijf?', 'Ja. Volgens het Voedingscentrum horen alle soorten water erin, ook water met een smaakje zoals citroen of munt.'],
  ['Maakt citroenwater je lichaam basisch?', 'Nee. Citroen is zuur, en je lichaam regelt de zuurgraad van je bloed zelf.'],
];

export default function Page() {
  return (
    <>
      <ArticleSchema
        headline="Is water met citroen gezond? Wat klopt er wel en niet"
        description="Water met citroen: wat voedingsdeskundigen erover zeggen, welke claims (detox, afvallen, ontzuren) niet kloppen en hoe je je tanden beschermt."
        image="https://www.water-zuivering.nl/assets/img/glas-water.webp"
        url="https://www.water-zuivering.nl/kennisbank/water-met-citroen"
        datePublished="2026-11-23"
        dateModified="2026-11-23"
      />
      <BreadcrumbSchema
        items={[
          { name: 'Home', url: 'https://www.water-zuivering.nl/' },
          { name: 'Kennisbank', url: 'https://www.water-zuivering.nl/kennisbank' },
          { name: "Water met citroen", url: 'https://www.water-zuivering.nl/kennisbank/water-met-citroen' },
        ]}
      />
      <FaqSchema items={FAQ} />
      <RevealObserver />
      <Header />

      <main>
        <section className="relative overflow-hidden">
          <div className="glow w-[480px] h-[480px] bg-amber/15 -top-40 -left-40" />
          <div className="relative max-w-3xl mx-auto px-6 py-16 md:py-24 text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-dark">Kennisbank</span>
            <h1 className="mt-3 font-display text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.1]">
              Is water met citroen gezond? Dit klopt er wel en niet van
            </h1>
            <p className="mt-5 text-dim text-lg">
              Een glas warm <strong className="text-ink">water met citroen</strong> op de nuchtere maag: veel mensen zweren erbij. Het zou je darmen reinigen, je lichaam ontzuren en helpen bij afvallen. Maar wat is er echt van waar? Hier lees je wat onafhankelijke bronnen zeggen, waar je op moet letten voor je tanden en hoe je citroenwater het lekkerst en het verstandigst drinkt.
            </p>
            <KortAntwoord bron={{ naam: "Voedingscentrum: Schijf van Vijf-vak water, thee en koffie", url: "https://www.voedingscentrum.nl/nl/gezond-eten-met-de-schijf-van-vijf/wat-staat-in-de-schijf-van-vijf-en-wat-niet/water-thee-en-koffie.aspx" }}>
              Water met citroen is gezond, vooral omdat het water is: geen suiker, geen calorieën, en het helpt je meer te drinken. Het Voedingscentrum rekent water met een smaakje tot de Schijf van Vijf. Claims als ontgiften, ontzuren of afvallen zijn niet bewezen. Wel tast het citroenzuur op den duur je tandglazuur aan.
            </KortAntwoord>
            <AuteurRegel bijgewerkt="23 november 2026" />
          </div>
        </section>

        <section className="relative bg-surface border-y border-edge">
          <div className="max-w-4xl mx-auto px-6 py-16 md:py-20">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-dark">Wat het doet</span>
            <h2 className="mt-3 font-display text-2xl md:text-3xl font-extrabold tracking-tight">Wat doet water met citroen wel?</h2>
            <p className="mt-4 text-dim leading-relaxed">
              Het grootste voordeel is simpel: je drinkt water. Volgens het Voedingscentrum horen alle soorten water in de Schijf van Vijf, ook water met een smaakje zoals citroen of munt. Smaakt water je met een schijfje citroen beter, en drink je daardoor meer in plaats van frisdrank of sap, dan is dat een echte winst.
            </p>
            <p className="mt-4 text-dim leading-relaxed">
              Wageningen-hoogleraar Renger Witkamp zei tegen Radar dat een glas warm water met een uitgeperste citroen verder vrijwel niets bijdraagt aan je gezondheid. De hoeveelheid vitamine C uit een paar druppels sap is klein, en in heet water gaat een deel ervan ook nog verloren.
            </p>
          </div>
        </section>

        <section className="relative">
          <div className="max-w-4xl mx-auto px-6 py-16 md:py-20">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-dark">Fabels</span>
            <h2 className="mt-3 font-display text-2xl md:text-3xl font-extrabold tracking-tight">Vijf claims over citroenwater: kloppen ze?</h2>
            <div className="mt-6 overflow-x-auto rounded-2xl border border-edge bg-white">
              <table className="w-full text-sm text-left">
                <thead className="bg-surface text-ink"><tr><th scope="col" className="px-4 py-3 font-semibold">Claim</th><th scope="col" className="px-4 py-3 font-semibold">Klopt het?</th><th scope="col" className="px-4 py-3 font-semibold">Waarom</th></tr></thead>
                <tbody>
                  <tr className="border-t border-edge"><td className="px-4 py-3 align-top font-semibold text-ink">Het reinigt je darmen of ontgift je lichaam</td><td className="px-4 py-3 align-top text-dim">Nee</td><td className="px-4 py-3 align-top text-dim">Volgens Etos is er geen bewezen effect op je darmen. Ontgiften doen je lever en nieren zelf</td></tr>
                  <tr className="border-t border-edge"><td className="px-4 py-3 align-top font-semibold text-ink">Het maakt je lichaam minder zuur</td><td className="px-4 py-3 align-top text-dim">Nee</td><td className="px-4 py-3 align-top text-dim">Citroen is zelf zuur. Je lichaam regelt de zuurgraad van je bloed zelf, wat je ook drinkt. Meer daarover bij alkalisch water</td></tr>
                  <tr className="border-t border-edge"><td className="px-4 py-3 align-top font-semibold text-ink">Je valt er sneller door af</td><td className="px-4 py-3 align-top text-dim">Alleen indirect</td><td className="px-4 py-3 align-top text-dim">Er zit vrijwel geen suiker in. Drink je het in plaats van frisdrank, dan scheelt dat calorieën</td></tr>
                  <tr className="border-t border-edge"><td className="px-4 py-3 align-top font-semibold text-ink">Het geeft veel vitamine C</td><td className="px-4 py-3 align-top text-dim">Weinig</td><td className="px-4 py-3 align-top text-dim">Een paar schijfjes of een scheutje sap leveren maar een klein deel van wat je per dag nodig hebt</td></tr>
                  <tr className="border-t border-edge"><td className="px-4 py-3 align-top font-semibold text-ink">Warm is beter dan koud</td><td className="px-4 py-3 align-top text-dim">Nee</td><td className="px-4 py-3 align-top text-dim">Warm water maakt het zuur juist agressiever voor je tanden, en een deel van de vitamine C gaat verloren</td></tr>
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-dim leading-relaxed">
              Lees ook waarom je lichaam niet "ontzuurd" hoeft te worden bij <Link href="/kennisbank/alkalisch-water" className="underline hover:text-ink">alkalisch water</Link>.
            </p>
          </div>
        </section>

        <section className="relative bg-surface border-y border-edge">
          <div className="max-w-4xl mx-auto px-6 py-16 md:py-20">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-dark">Tanden</span>
            <h2 className="mt-3 font-display text-2xl md:text-3xl font-extrabold tracking-tight">Het enige echte nadeel: je tanden</h2>
            <p className="mt-4 text-dim leading-relaxed">
              Citroensap is zuur. Volgens de Consumentenbond zijn het juist voedingszuren zoals citroenzuur die tanderosie veroorzaken: het glazuur lost langzaam op. Het Voedingscentrum schrijft ook dat water met zuren zoals citroenzuur minder goed is voor je tanden. Glazuur dat weg is, groeit niet meer terug.
            </p>
            <p className="mt-4 text-dim leading-relaxed">
              Drink je af en toe een glas, dan is dat geen probleem. Drink je de hele dag door citroenwater, dan is je gebit vaak aan het zuur blootgesteld. Zo beperk je de schade:
            </p>
            <ul className="mt-4 space-y-2 text-dim leading-relaxed list-disc pl-5">
              <li><strong className="text-ink">Drink het in één keer</strong> in plaats van er de hele dag van te nippen.</li>
              <li><strong className="text-ink">Gebruik een rietje</strong>, zodat het zuur minder langs je tanden gaat.</li>
              <li><strong className="text-ink">Spoel na met gewoon water.</strong></li>
              <li><strong className="text-ink">Poets niet direct erna.</strong> Wacht ongeveer een half uur, want net na iets zuurs is je glazuur zachter.</li>
              <li><strong className="text-ink">Gebruik een tandpasta met fluoride.</strong> Dat maakt je glazuur sterker tegen zuren.</li>
              <li><strong className="text-ink">Wissel af</strong> met munt of komkommer: die geven smaak zonder zuur.</li>
            </ul>
          </div>
        </section>

        <section className="relative">
          <div className="max-w-4xl mx-auto px-6 py-16 md:py-20">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-dark">Zo maak je het</span>
            <h2 className="mt-3 font-display text-2xl md:text-3xl font-extrabold tracking-tight">Zo maak je water met citroen</h2>
            <ol className="mt-4 space-y-2 text-dim leading-relaxed list-decimal pl-5">
              <li>Vul een glas of karaf met koud of lauw water. Gebruik geen kokend water.</li>
              <li>Doe er een paar dunne schijfjes citroen in, of een scheutje vers geperst sap. Een halve citroen per liter is genoeg.</li>
              <li>Was de citroen eerst als je de schil meegebruikt.</li>
              <li>Bewaar een karaf in de koelkast en drink hem dezelfde dag op.</li>
            </ol>
            <p className="mt-4 text-dim leading-relaxed">
              Lekker variëren? Combineer citroen met munt, gember of komkommer. Meer combinaties vind je bij <Link href="/kennisbank/fruitwater-maken" className="underline hover:text-ink">fruitwater maken</Link>.
            </p>
          </div>
        </section>

        <section className="relative bg-surface border-y border-edge">
          <div className="max-w-4xl mx-auto px-6 py-16 md:py-20">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-dark">Beter water</span>
            <h2 className="mt-3 font-display text-2xl md:text-3xl font-extrabold tracking-tight">Begin met lekker water</h2>
            <p className="mt-4 text-dim leading-relaxed">
              Citroenwater smaakt zo goed als het water waarmee je het maakt. Nederlands kraanwater is veilig om te drinken. Vind je de smaak niet lekker, of wil je weten wat er verder in je water zit, zoals PFAS en medicijnresten? Met een <Link href="/osmose-waterfilter" className="underline hover:text-ink">osmose waterfilter</Link> tap je gefilterd water uit je eigen keukenkraan, en met de <Link href="/pfas-check" className="underline hover:text-ink">PFAS-check</Link> zie je wat er in jouw postcode gemeten is.
            </p>
          </div>
        </section>


        <section className="relative">
          <div className="max-w-4xl mx-auto px-6 py-16 md:py-20">
            <div className="text-center">
              <span className="text-xs font-bold uppercase tracking-widest text-amber-dark">Vragen</span>
              <h2 className="mt-3 font-display text-2xl md:text-3xl font-extrabold tracking-tight">Veelgestelde vragen over water met citroen</h2>
            </div>
            <div className="mt-10 space-y-3">
              {FAQ.map(([vraag, antwoord]) => (
                <details key={vraag} className="reveal group rounded-2xl card p-5">
                  <summary className="cursor-pointer list-none flex items-center justify-between gap-4 font-display font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber rounded">
                    {vraag}
                    <svg className="shrink-0 transition-transform group-open:rotate-45 text-amber-dark" width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
                  </summary>
                  <p className="mt-3 text-sm text-dim leading-relaxed">{antwoord}</p>
                </details>
              ))}
            </div>
            <div className="mt-12">
              <p className="font-display font-bold text-ink">Bronnen</p>
              <ul className="mt-3 space-y-1 text-sm text-dim list-disc pl-5">
                <li><a href="https://www.voedingscentrum.nl/nl/gezond-eten-met-de-schijf-van-vijf/wat-staat-in-de-schijf-van-vijf-en-wat-niet/water-thee-en-koffie.aspx" target="_blank" rel="noopener noreferrer" className="underline hover:text-ink">Voedingscentrum: Schijf van Vijf-vak water, thee en koffie</a></li>
                <li><a href="https://radar.avrotros.nl/artikel/voor-eens-en-altijd-is-warm-water-met-citroen-drinken-goed-voor-je-of-niet-51124" target="_blank" rel="noopener noreferrer" className="underline hover:text-ink">Radar: is warm water met citroen drinken goed voor je of niet?</a></li>
                <li><a href="https://www.consumentenbond.nl/nieuws/2017/sinaasappelsap-en-energiedrank-bijzonder-slecht-voor-gebit" target="_blank" rel="noopener noreferrer" className="underline hover:text-ink">Consumentenbond: sinaasappelsap en energiedrank slecht voor gebit</a></li>
                <li><a href="https://www.etos.nl/advies/voeding/citroen/" target="_blank" rel="noopener noreferrer" className="underline hover:text-ink">Etos: citroen</a></li>
                <li><a href="https://www.voedingscentrum.nl/encyclopedie/water.aspx" target="_blank" rel="noopener noreferrer" className="underline hover:text-ink">Voedingscentrum: water</a></li>
              </ul>
            </div>
          </div>
        </section>

        <section className="relative bg-ink text-white overflow-hidden">
          <div className="glow w-[420px] h-[420px] bg-amber/15 -top-32 -right-32" />
          <div className="relative max-w-3xl mx-auto px-6 py-16 md:py-24 text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-amber">Volgende stap</span>
            <h2 className="mt-3 font-display text-2xl md:text-3xl font-extrabold tracking-tight">Lekker water, gewoon uit je eigen kraan</h2>
            <p className="mt-4 text-white/70">Vraag een vrijblijvende offerte aan en ontdek wat een Water-zuivering systeem voor jouw huishouden betekent.</p>
            <Link href="/aanmelden" className="cursor-pointer mt-8 inline-flex items-center gap-2 rounded-full bg-amber px-7 py-4 text-sm font-bold text-ink hover:bg-amber-dark hover:text-white transition-colors shadow-xl shadow-amber/25">
              Vraag vrijblijvend een offerte aan
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
