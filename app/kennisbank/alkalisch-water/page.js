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
  alternates: { canonical: '/kennisbank/alkalisch-water' },
  title: "Alkalisch water: wat is het en heb je het nodig?",
  description:
    "Alkalisch water is water met een pH boven 7. Hoe het gemaakt wordt, wat onderzoek zegt over de gezondheid en waarom kraanwater al licht basisch is.",
  openGraph: {
    title: "Alkalisch water: wat is het en heb je het nodig?",
    description: "Wat alkalisch (basisch) water is, hoe ionisatoren en mineraalfilters werken, wat het Wereld Kanker Onderzoek Fonds en het Voedingscentrum zeggen, en of je het nodig hebt.",
    url: 'https://www.water-zuivering.nl/kennisbank/alkalisch-water',
    images: ['/assets/img/glas-water.webp'],
  },
};

const FAQ = [
  ['Wat is alkalisch water?', 'Water met een pH hoger dan 7. Alkalisch en basisch betekenen hetzelfde. Verkochte producten zitten meestal rond pH 8 tot 9,5.'],
  ['Is alkalisch water gezond?', 'Er is geen bewijs dat het gezonder is dan gewoon water. Volgens het Wereld Kanker Onderzoek Fonds neutraliseert maagzuur het direct, zodat er geen effect te verwachten is.'],
  ['Is kraanwater alkalisch?', 'Meestal licht. De norm voor drinkwater is pH 7 tot 9,5. Brabant Water meet bijvoorbeeld pH 8,22 in Tilburg en 7,60 tot 8,20 in Breda.'],
  ['Wat is het verschil tussen alkalisch en basisch water?', 'Er is geen verschil. Het zijn twee woorden voor water met een pH boven 7.'],
  ['Hoe maak je alkalisch water?', 'Met een waterionisator, een mineraal- of alkalinefilter, druppels of tabletten. Je kunt het ook kant-en-klaar in flessen kopen.'],
  ['Werkt een waterionisator?', 'Hij verhoogt de pH van het water wel. Dat dit gezondheidsvoordelen geeft, is niet bewezen, omdat je maagzuur de pH direct weer neutraliseert.'],
  ['Maakt een osmosefilter water alkalisch?', 'Nee. Osmosewater heeft juist een iets lagere pH, omdat de mineralen eruit zijn. Een mineraalfilter na het membraan voegt weer calcium en magnesium toe.'],
  ['Wat is beter: alkalisch water of gefilterd water?', 'Voor je gezondheid maakt de pH volgens onafhankelijke bronnen niet uit. Wil je beter water, kijk dan naar wat erin zit, zoals PFAS en medicijnresten. Een filter dat die tegenhoudt, doet daar wel iets aan.'],
];

export default function Page() {
  return (
    <>
      <ArticleSchema
        headline="Alkalisch water: wat is het en heb je het nodig?"
        description="Wat alkalisch (basisch) water is, hoe ionisatoren en mineraalfilters werken, wat het Wereld Kanker Onderzoek Fonds en het Voedingscentrum zeggen, en of je het nodig hebt."
        image="https://www.water-zuivering.nl/assets/img/glas-water.webp"
        url="https://www.water-zuivering.nl/kennisbank/alkalisch-water"
        datePublished="2026-11-23"
        dateModified="2026-11-23"
      />
      <BreadcrumbSchema
        items={[
          { name: 'Home', url: 'https://www.water-zuivering.nl/' },
          { name: 'Kennisbank', url: 'https://www.water-zuivering.nl/kennisbank' },
          { name: "Alkalisch water", url: 'https://www.water-zuivering.nl/kennisbank/alkalisch-water' },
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
              Alkalisch water: wat is het en heb je het nodig?
            </h1>
            <p className="mt-5 text-dim text-lg">
              <strong className="text-ink">Alkalisch water</strong> wordt verkocht in flessen, met druppels en met apparaten die soms duizenden euro’s kosten. Het zou gezonder zijn dan gewoon water. Hier lees je wat alkalisch water precies is, hoe het gemaakt wordt, wat onafhankelijke bronnen over de gezondheid zeggen en wat je zelf het beste kunt doen.
            </p>
            <KortAntwoord bron={{ naam: "Wereld Kanker Onderzoek Fonds: helpt het drinken van basisch water bij kanker?", url: "https://www.wkof.nl/leven-met-kanker/voedingenkankerinfo/helpt-het-drinken-van-basisch-water-bij-kanker/" }}>
              Alkalisch water, ook basisch water genoemd, is water met een pH hoger dan 7. Nederlands kraanwater is meestal al licht basisch: Brabant Water meet in Tilburg bijvoorbeeld pH 8,22. Volgens het Wereld Kanker Onderzoek Fonds is er geen bewijs dat basisch water gezondheidsvoordelen heeft, omdat maagzuur het direct neutraliseert.
            </KortAntwoord>
            <AuteurRegel bijgewerkt="23 november 2026" />
          </div>
        </section>

        <section className="relative bg-surface border-y border-edge">
          <div className="max-w-4xl mx-auto px-6 py-16 md:py-20">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-dark">Uitleg</span>
            <h2 className="mt-3 font-display text-2xl md:text-3xl font-extrabold tracking-tight">Wat is alkalisch water?</h2>
            <p className="mt-4 text-dim leading-relaxed">
              De zuurgraad van water druk je uit in de pH. Een pH van 7 is neutraal. Lager dan 7 is zuur, hoger dan 7 heet basisch. <strong className="text-ink">Alkalisch</strong> is een ander woord voor basisch: alkalisch water en basisch water zijn dus hetzelfde.
            </p>
            <p className="mt-4 text-dim leading-relaxed">
              Producten die als alkalisch water worden verkocht, zitten meestal rond pH 8 tot 9,5. Het verschil met gewoon water zit volgens de verkopers in die hogere pH, en soms in toegevoegde mineralen zoals magnesium.
            </p>
          </div>
        </section>

        <section className="relative">
          <div className="max-w-4xl mx-auto px-6 py-16 md:py-20">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-dark">Kraanwater</span>
            <h2 className="mt-3 font-display text-2xl md:text-3xl font-extrabold tracking-tight">Is Nederlands kraanwater al alkalisch?</h2>
            <p className="mt-4 text-dim leading-relaxed">
              Ja, meestal wel. Drinkwaterbedrijven houden de pH bewust iets boven de 7, zodat het water de leidingen niet aantast. De wettelijke norm voor drinkwater is een pH tussen 7 en 9,5.
            </p>
            <div className="mt-6 overflow-x-auto rounded-2xl border border-edge bg-white">
              <table className="w-full text-sm text-left">
                <thead className="bg-surface text-ink"><tr><th scope="col" className="px-4 py-3 font-semibold">Plaats</th><th scope="col" className="px-4 py-3 font-semibold">Waterbedrijf</th><th scope="col" className="px-4 py-3 font-semibold">pH volgens het waterbedrijf</th></tr></thead>
                <tbody>
                  <tr className="border-t border-edge"><td className="px-4 py-3 align-top font-semibold text-ink">Breda</td><td className="px-4 py-3 align-top text-dim">Brabant Water</td><td className="px-4 py-3 align-top text-dim">7,60 – 8,20</td></tr>
                  <tr className="border-t border-edge"><td className="px-4 py-3 align-top font-semibold text-ink">Tilburg</td><td className="px-4 py-3 align-top text-dim">Brabant Water</td><td className="px-4 py-3 align-top text-dim">8,22</td></tr>
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-dim leading-relaxed">
              Uit de kraan komt in Nederland dus al water met een pH boven 7. Wat de pH van kraanwater precies betekent en hoe die per waterbedrijf verschilt, lees je in <Link href="/kennisbank/ph-kraanwater" className="underline hover:text-ink">pH van kraanwater</Link>.
            </p>
          </div>
        </section>

        <section className="relative bg-surface border-y border-edge">
          <div className="max-w-4xl mx-auto px-6 py-16 md:py-20">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-dark">Soorten</span>
            <h2 className="mt-3 font-display text-2xl md:text-3xl font-extrabold tracking-tight">Hoe wordt alkalisch water gemaakt?</h2>
            <p className="mt-4 text-dim leading-relaxed">
              Er zijn grofweg vier manieren om aan water met een hogere pH te komen. Het Wereld Kanker Onderzoek Fonds noemt ook dat bedrijven er pillen, druppels en apparaten voor verkopen.
            </p>
            <div className="mt-6 overflow-x-auto rounded-2xl border border-edge bg-white">
              <table className="w-full text-sm text-left">
                <thead className="bg-surface text-ink"><tr><th scope="col" className="px-4 py-3 font-semibold">Manier</th><th scope="col" className="px-4 py-3 font-semibold">Hoe het werkt</th><th scope="col" className="px-4 py-3 font-semibold">Om op te letten</th></tr></thead>
                <tbody>
                  <tr className="border-t border-edge"><td className="px-4 py-3 align-top font-semibold text-ink">Ionisator (waterionisator)</td><td className="px-4 py-3 align-top text-dim">Een apparaat splitst het water met elektriciteit in een basisch en een zuur deel</td><td className="px-4 py-3 align-top text-dim">Vaak duur in aanschaf, en de gezondheidsclaims zijn niet bewezen</td></tr>
                  <tr className="border-t border-edge"><td className="px-4 py-3 align-top font-semibold text-ink">Mineraalfilter of alkalinefilter</td><td className="px-4 py-3 align-top text-dim">Een patroon geeft mineralen zoals magnesium of calcium af aan het water</td><td className="px-4 py-3 align-top text-dim">Het filter moet je regelmatig vervangen</td></tr>
                  <tr className="border-t border-edge"><td className="px-4 py-3 align-top font-semibold text-ink">Druppels of tabletten</td><td className="px-4 py-3 align-top text-dim">Je doet een basische oplossing in een glas of fles water</td><td className="px-4 py-3 align-top text-dim">Kosten per liter lopen op, en de pH zakt weer als het water staat</td></tr>
                  <tr className="border-t border-edge"><td className="px-4 py-3 align-top font-semibold text-ink">Alkalisch water in flessen</td><td className="px-4 py-3 align-top text-dim">Kant-en-klaar te koop in de supermarkt</td><td className="px-4 py-3 align-top text-dim">Je koopt en sjouwt weer flessen, met plastic afval</td></tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section className="relative">
          <div className="max-w-4xl mx-auto px-6 py-16 md:py-20">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-dark">Gezondheid</span>
            <h2 className="mt-3 font-display text-2xl md:text-3xl font-extrabold tracking-tight">Is alkalisch water gezonder?</h2>
            <p className="mt-4 text-dim leading-relaxed">
              Daar is geen bewijs voor. Het Wereld Kanker Onderzoek Fonds legt uit dat maagzuur basisch water direct neutraliseert zodra het in je maag komt. Daardoor kan het drinken ervan volgens hen geen invloed hebben op bijvoorbeeld kanker. Het fonds raadt basisch water daarvoor dan ook af.
            </p>
            <p className="mt-4 text-dim leading-relaxed">
              Je lichaam regelt de zuurgraad van je bloed zelf. Die ligt volgens het fonds tussen pH 7,35 en 7,45, en dat verander je niet met wat je drinkt. Ook het idee dat voeding of stress je lichaam "verzuurt" en zo ziek maakt, noemt het fonds onjuist.
            </p>
            <p className="mt-4 text-dim leading-relaxed">
              Het Voedingscentrum ziet gewoon kraanwater als een goede keus: het voldoet aan strenge eisen, bevat geen calorieën en tast je tanden niet aan.
            </p>
          </div>
        </section>

        <section className="relative bg-surface border-y border-edge">
          <div className="max-w-4xl mx-auto px-6 py-16 md:py-20">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-dark">Wat wel</span>
            <h2 className="mt-3 font-display text-2xl md:text-3xl font-extrabold tracking-tight">Wil je beter drinkwater? Kijk naar wat erin zit, niet naar de pH</h2>
            <p className="mt-4 text-dim leading-relaxed">
              Wie alkalisch water zoekt, wil meestal gewoon het beste water drinken. De pH zegt daar weinig over. Belangrijker is welke stoffen er in je water zitten, zoals sporen van PFAS en medicijnresten. Wat er in jouw postcode gemeten is, zie je met de <Link href="/pfas-check" className="underline hover:text-ink">PFAS-check</Link>.
            </p>
            <p className="mt-4 text-dim leading-relaxed">
              Een <Link href="/osmose-waterfilter" className="underline hover:text-ink">osmose waterfilter</Link> haalt die stoffen grotendeels uit je drinkwater. Daarbij gaan ook de mineralen eruit, waardoor osmosewater een iets lagere pH heeft. Een mineraalfilter als laatste stap voegt calcium en magnesium weer toe. Daarmee maak je geen "wonderwater", maar wel zuiver drinkwater met mineralen, gewoon uit je eigen kraan.
            </p>
          </div>
        </section>


        <section className="relative">
          <div className="max-w-4xl mx-auto px-6 py-16 md:py-20">
            <div className="text-center">
              <span className="text-xs font-bold uppercase tracking-widest text-amber-dark">Vragen</span>
              <h2 className="mt-3 font-display text-2xl md:text-3xl font-extrabold tracking-tight">Veelgestelde vragen over alkalisch water</h2>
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
                <li><a href="https://www.wkof.nl/leven-met-kanker/voedingenkankerinfo/helpt-het-drinken-van-basisch-water-bij-kanker/" target="_blank" rel="noopener noreferrer" className="underline hover:text-ink">Wereld Kanker Onderzoek Fonds: helpt het drinken van basisch water bij kanker?</a></li>
                <li><a href="https://www.voedingscentrum.nl/encyclopedie/water.aspx" target="_blank" rel="noopener noreferrer" className="underline hover:text-ink">Voedingscentrum: water</a></li>
                <li><a href="https://www.brabantwater.nl/drinkwater/waterkwaliteit/waterkwaliteit-opvragen/tilburg" target="_blank" rel="noopener noreferrer" className="underline hover:text-ink">Brabant Water: waterkwaliteit in Tilburg</a></li>
                <li><a href="https://www.brabantwater.nl/drinkwater/waterkwaliteit/waterkwaliteit-opvragen/breda" target="_blank" rel="noopener noreferrer" className="underline hover:text-ink">Brabant Water: waterkwaliteit in Breda</a></li>
              </ul>
            </div>
          </div>
        </section>

        <section className="relative bg-ink text-white overflow-hidden">
          <div className="glow w-[420px] h-[420px] bg-amber/15 -top-32 -right-32" />
          <div className="relative max-w-3xl mx-auto px-6 py-16 md:py-24 text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-amber">Volgende stap</span>
            <h2 className="mt-3 font-display text-2xl md:text-3xl font-extrabold tracking-tight">Zuiver drinkwater met mineralen, uit je eigen kraan</h2>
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
