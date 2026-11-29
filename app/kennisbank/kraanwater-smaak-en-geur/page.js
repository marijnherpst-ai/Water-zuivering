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
  alternates: { canonical: '/kennisbank/kraanwater-smaak-en-geur' },
  title: "Kraanwater smaakt of ruikt raar? Zo vind je de oorzaak",
  description:
    "Kraanwater dat naar metaal smaakt, naar rotte eieren ruikt of muf is? Per smaak en geur de meest waarschijnlijke oorzaak en wat je zelf kunt doen.",
  openGraph: {
    title: "Kraanwater smaakt of ruikt raar? Zo vind je de oorzaak",
    description: "Kraanwater met een vreemde smaak of geur: zo test je of het aan je leidingen, je boiler of het waterbedrijf ligt, en wat je per smaak of geur doet.",
    url: 'https://www.water-zuivering.nl/kennisbank/kraanwater-smaak-en-geur',
    images: ['/assets/img/een-kraan.jpg'],
  },
};

const FAQ = [
  ['Waarom smaakt mijn kraanwater ineens raar?', 'Meestal door water dat lang in de leidingen heeft gestaan, door een probleem in één kraan of door de boiler. Spoel eerst een paar minuten door en vergelijk meerdere kranen.'],
  ['Waarom ruikt mijn kraanwater naar rotte eieren?', 'Ruik je het zonder dat de kraan loopt, dan komt het uit de afvoer. Ruikt alleen het warme water zo, dan ligt het meestal aan bacteriën in de boiler.'],
  ['Is kraanwater dat naar metaal smaakt gevaarlijk?', 'Meestal niet. Het komt vaak van water dat lang in koperen leidingen stond. Spoel door tot het water koud is. Blijft de smaak, laat dan je leidingen controleren.'],
  ['Wat moet ik doen als alle kranen vreemd smaken?', 'Spoel eerst meerdere kranen tegelijk een paar minuten door. Blijft het, neem dan contact op met de storingsdienst van je waterbedrijf.'],
  ['Waarom smaakt het water uit één kraan anders?', 'Dan zit het probleem waarschijnlijk in die kraan of de leiding ernaartoe. Vitens en PWN raden aan dan een loodgieter of je verhuurder in te schakelen.'],
  ['Kan een waterontharder de smaak van kraanwater veranderen?', 'Ja. Vitens noemt een waterontharder als mogelijke oorzaak. Zet hem tijdelijk uit en spoel door om te zien of de smaak verdwijnt.'],
  ['Waarom ruikt mijn kraanwater naar chloor?', 'In Nederland wordt normaal geen chloor toegevoegd. Ruik je het toch, dan gaat het meestal om tijdelijke werkzaamheden aan het leidingnet.'],
  ['Helpt een waterfilter tegen een vieze smaak?', 'Als het water zelf in orde is, ja: een koolfilter of osmosefilter houdt stoffen tegen die smaak en geur geven. Ligt het aan je boiler of afvoer, los dan eerst die oorzaak op.'],
];

export default function Page() {
  return (
    <>
      <ArticleSchema
        headline="Kraanwater smaakt of ruikt raar? Zo vind je de oorzaak"
        description="Kraanwater met een vreemde smaak of geur: zo test je of het aan je leidingen, je boiler of het waterbedrijf ligt, en wat je per smaak of geur doet."
        image="https://www.water-zuivering.nl/assets/img/een-kraan.jpg"
        url="https://www.water-zuivering.nl/kennisbank/kraanwater-smaak-en-geur"
        datePublished="2026-11-23"
        dateModified="2026-11-23"
      />
      <BreadcrumbSchema
        items={[
          { name: 'Home', url: 'https://www.water-zuivering.nl/' },
          { name: 'Kennisbank', url: 'https://www.water-zuivering.nl/kennisbank' },
          { name: "Kraanwater smaakt of ruikt raar", url: 'https://www.water-zuivering.nl/kennisbank/kraanwater-smaak-en-geur' },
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
              Kraanwater smaakt of ruikt raar: zo vind je de oorzaak
            </h1>
            <p className="mt-5 text-dim text-lg">
              Smaakt je kraanwater ineens naar metaal, ruikt het naar rotte eieren of is het muf? Dat is vervelend, maar het betekent zelden dat het water van je waterbedrijf niet goed is. Meestal zit de oorzaak in je eigen huis. Hier lees je hoe je in een paar minuten uitzoekt waar het vandaan komt en wat je per <strong className="text-ink">smaak of geur</strong> kunt doen.
            </p>
            <KortAntwoord bron={{ naam: "Vitens: afwijkende geur of smaak", url: "https://www.vitens.nl/service/afwijkende-geur-of-smaak" }}>
              Proef het water uit meerdere kranen en spoel de leidingen een paar minuten door. Gaat het om één kraan, dan zit het probleem in die kraan of binnenleiding. Ruikt alleen het warme water, dan ligt het meestal aan de boiler. Blijft de smaak bij alle kranen, dan meld je het bij je waterbedrijf, zoals Vitens adviseert.
            </KortAntwoord>
            <AuteurRegel bijgewerkt="23 november 2026" />
          </div>
        </section>

        <section className="relative bg-surface border-y border-edge">
          <div className="max-w-4xl mx-auto px-6 py-16 md:py-20">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-dark">Stap voor stap</span>
            <h2 className="mt-3 font-display text-2xl md:text-3xl font-extrabold tracking-tight">Eerst uitzoeken: ligt het aan je huis of aan het water?</h2>
            <p className="mt-4 text-dim leading-relaxed">
              Vitens en PWN adviseren allebei dezelfde eerste stappen. Daarmee weet je binnen een paar minuten waar je moet zoeken.
            </p>
            <ol className="mt-4 space-y-2 text-dim leading-relaxed list-decimal pl-5">
              <li><strong className="text-ink">Proef meerdere kranen.</strong> Vergelijk de keuken met de badkamer. Gaat het om één kraan, dan zit het probleem waarschijnlijk in die kraan of de leiding ernaartoe.</li>
              <li><strong className="text-ink">Vergelijk koud en warm water.</strong> Ruikt alleen het warme water vreemd, dan ligt de oorzaak meestal in je boiler of geiser, niet in het drinkwater.</li>
              <li><strong className="text-ink">Spoel door.</strong> Zet meerdere kranen tegelijk een paar minuten open. Water dat lang in de leidingen heeft gestaan, kan een andere smaak krijgen.</li>
              <li><strong className="text-ink">Kijk naar apparaten.</strong> Heb je een waterontharder of filter? Vitens noemt dat ook als mogelijke oorzaak. Zet hem tijdelijk uit en spoel opnieuw door.</li>
              <li><strong className="text-ink">Blijft het bij alle kranen?</strong> Bel dan de storingsdienst van je waterbedrijf. Bij Vitens is dat het gratis nummer 0800 0359.</li>
            </ol>
          </div>
        </section>

        <section className="relative">
          <div className="max-w-4xl mx-auto px-6 py-16 md:py-20">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-dark">Per smaak en geur</span>
            <h2 className="mt-3 font-display text-2xl md:text-3xl font-extrabold tracking-tight">Welke smaak of geur, welke oorzaak?</h2>
            <p className="mt-4 text-dim leading-relaxed">
              De smaak of geur zegt vaak al veel over de oorzaak. Dit overzicht helpt je op weg:
            </p>
            <div className="mt-6 overflow-x-auto rounded-2xl border border-edge bg-white">
              <table className="w-full text-sm text-left">
                <thead className="bg-surface text-ink"><tr><th scope="col" className="px-4 py-3 font-semibold">Smaak of geur</th><th scope="col" className="px-4 py-3 font-semibold">Meest waarschijnlijke oorzaak</th><th scope="col" className="px-4 py-3 font-semibold">Wat je doet</th></tr></thead>
                <tbody>
                  <tr className="border-t border-edge"><td className="px-4 py-3 align-top font-semibold text-ink">Rotte eieren</td><td className="px-4 py-3 align-top text-dim">Alleen warm water: bacteriën in de boiler. Ook bij de gootsteen zonder dat de kraan loopt: de afvoer</td><td className="px-4 py-3 align-top text-dim">Boiler laten controleren, of de sifon en afvoer schoonmaken</td></tr>
                  <tr className="border-t border-edge"><td className="px-4 py-3 align-top font-semibold text-ink">Metaal of bloed</td><td className="px-4 py-3 align-top text-dim">Water dat lang in koperen of oude leidingen stond</td><td className="px-4 py-3 align-top text-dim">Doorspoelen tot het water koud uit de leiding komt</td></tr>
                  <tr className="border-t border-edge"><td className="px-4 py-3 align-top font-semibold text-ink">Muf of aards</td><td className="px-4 py-3 align-top text-dim">Stilstaand water in een kraan of slang, of natuurlijke stoffen in het water</td><td className="px-4 py-3 align-top text-dim">Doorspoelen, en het waterbedrijf bellen als het overal speelt</td></tr>
                  <tr className="border-t border-edge"><td className="px-4 py-3 align-top font-semibold text-ink">Plastic of rubber</td><td className="px-4 py-3 align-top text-dim">Nieuwe slangen, kranen of kunststof leidingen</td><td className="px-4 py-3 align-top text-dim">Een paar dagen goed doorspoelen, de smaak verdwijnt meestal vanzelf</td></tr>
                  <tr className="border-t border-edge"><td className="px-4 py-3 align-top font-semibold text-ink">Chloor of zwembad</td><td className="px-4 py-3 align-top text-dim">Werkzaamheden aan het leidingnet in je buurt</td><td className="px-4 py-3 align-top text-dim">Zie hieronder, het is meestal tijdelijk</td></tr>
                  <tr className="border-t border-edge"><td className="px-4 py-3 align-top font-semibold text-ink">Zout of zeep</td><td className="px-4 py-3 align-top text-dim">Een waterontharder die niet goed werkt</td><td className="px-4 py-3 align-top text-dim">De ontharder uitzetten en laten nakijken</td></tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section className="relative bg-surface border-y border-edge">
          <div className="max-w-4xl mx-auto px-6 py-16 md:py-20">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-dark">Rotte eieren</span>
            <h2 className="mt-3 font-display text-2xl md:text-3xl font-extrabold tracking-tight">Kraanwater ruikt naar rotte eieren</h2>
            <p className="mt-4 text-dim leading-relaxed">
              Die geur komt van zwavelwaterstof. Kijk eerst of je de geur ook ruikt zonder dat de kraan loopt. Dan komt hij waarschijnlijk uit de afvoer: een opgedroogde of vuile sifon laat rioolgeur door. Een emmer water door het putje en de sifon schoonmaken lost dat vaak op.
            </p>
            <p className="mt-4 text-dim leading-relaxed">
              Ruik je het alleen als het warme water loopt, dan zit de oorzaak meestal in je boiler. Als het water daarin te lang staat of niet heet genoeg wordt, kunnen bacteriën die geur maken. Laat de boiler door een installateur controleren. Houd warm water op minimaal 60 °C, zoals ook Dunea adviseert tegen bacteriën. Meer daarover lees je in <Link href="/kennisbank/legionella-voorkomen" className="underline hover:text-ink">legionella voorkomen</Link>.
            </p>
          </div>
        </section>

        <section className="relative">
          <div className="max-w-4xl mx-auto px-6 py-16 md:py-20">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-dark">Metaal</span>
            <h2 className="mt-3 font-display text-2xl md:text-3xl font-extrabold tracking-tight">Kraanwater smaakt naar metaal</h2>
            <p className="mt-4 text-dim leading-relaxed">
              Een metaalsmaak komt meestal van water dat lang in de leidingen in je huis heeft gestaan, bijvoorbeeld na een nacht of een vakantie. Koperen leidingen kunnen dan wat koper aan het water afgeven. Voor koper in drinkwater geldt een wettelijke norm van 2 milligram per liter.
            </p>
            <p className="mt-4 text-dim leading-relaxed">
              Laat de koude kraan lopen tot het water merkbaar kouder wordt: dan komt het vers uit de leiding in de straat. Heb je een oud huis, dan kunnen er nog loden leidingen liggen. Hoe je die herkent, lees je bij <Link href="/kennisbank/loden-leidingen" className="underline hover:text-ink">loden leidingen</Link>. Ziet het water er ook bruin uit, kijk dan bij <Link href="/kennisbank/bruin-water-uit-de-kraan" className="underline hover:text-ink">bruin water uit de kraan</Link>.
            </p>
          </div>
        </section>

        <section className="relative bg-surface border-y border-edge">
          <div className="max-w-4xl mx-auto px-6 py-16 md:py-20">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-dark">Muf en chloor</span>
            <h2 className="mt-3 font-display text-2xl md:text-3xl font-extrabold tracking-tight">Muf, aards of naar chloor</h2>
            <p className="mt-4 text-dim leading-relaxed">
              Een muffe smaak komt vaak van water dat in een kraan, slang of weinig gebruikte leiding heeft stilgestaan. Spoel die goed door. Speelt het in je hele huis en blijft het, dan kan het aan het water zelf liggen. Natuurlijke stoffen uit bijvoorbeeld algen kunnen het water een aardse smaak geven. Meld dat bij je waterbedrijf, zodat het kan nagaan wat er speelt.
            </p>
            <p className="mt-4 text-dim leading-relaxed">
              Ruikt je water naar chloor? In Nederland voegen waterbedrijven normaal gesproken geen chloor toe. Proef je het toch, dan gaat het meestal om tijdelijke werkzaamheden aan het leidingnet. Hoe dat zit, staat in <Link href="/kennisbank/chloor-in-kraanwater" className="underline hover:text-ink">chloor in kraanwater</Link>.
            </p>
          </div>
        </section>

        <section className="relative">
          <div className="max-w-4xl mx-auto px-6 py-16 md:py-20">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-dark">Filter</span>
            <h2 className="mt-3 font-display text-2xl md:text-3xl font-extrabold tracking-tight">Helpt een waterfilter tegen een vreemde smaak?</h2>
            <p className="mt-4 text-dim leading-relaxed">
              Ligt de oorzaak in je boiler, afvoer of leidingen, los dan eerst die oorzaak op. Een filter op je drinkwaterkraan helpt niet tegen een boiler die stinkt of een afvoer die rioolgeur doorlaat.
            </p>
            <p className="mt-4 text-dim leading-relaxed">
              Is je water in orde, maar vind je de smaak gewoon niet lekker? Dan kan een filter wel helpen. Een koolfilter houdt stoffen tegen die smaak en geur geven. Een <Link href="/osmose-waterfilter" className="underline hover:text-ink">osmose waterfilter</Link> gaat verder en haalt ook kalk en sporen van PFAS en medicijnresten grotendeels weg, zodat je water uit je eigen kraan neutraal en fris smaakt.
            </p>
          </div>
        </section>


        <section className="relative">
          <div className="max-w-4xl mx-auto px-6 py-16 md:py-20">
            <div className="text-center">
              <span className="text-xs font-bold uppercase tracking-widest text-amber-dark">Vragen</span>
              <h2 className="mt-3 font-display text-2xl md:text-3xl font-extrabold tracking-tight">Veelgestelde vragen over de smaak en geur van kraanwater</h2>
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
                <li><a href="https://www.vitens.nl/service/afwijkende-geur-of-smaak" target="_blank" rel="noopener noreferrer" className="underline hover:text-ink">Vitens: afwijkende geur of smaak</a></li>
                <li><a href="https://www.pwn.nl/veelgestelde-vragen" target="_blank" rel="noopener noreferrer" className="underline hover:text-ink">PWN: veelgestelde vragen over drinkwater</a></li>
                <li><a href="https://www.dunea.nl/drinkwater/waterhardheid" target="_blank" rel="noopener noreferrer" className="underline hover:text-ink">Dunea: waterhardheid en tips tegen kalk</a></li>
                <li><a href="https://wetten.overheid.nl/BWBR0030111" target="_blank" rel="noopener noreferrer" className="underline hover:text-ink">Drinkwaterbesluit (wettelijke normen voor drinkwater)</a></li>
              </ul>
            </div>
          </div>
        </section>

        <section className="relative bg-ink text-white overflow-hidden">
          <div className="glow w-[420px] h-[420px] bg-amber/15 -top-32 -right-32" />
          <div className="relative max-w-3xl mx-auto px-6 py-16 md:py-24 text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-amber">Volgende stap</span>
            <h2 className="mt-3 font-display text-2xl md:text-3xl font-extrabold tracking-tight">Fris smakend water, uit je eigen kraan</h2>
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
