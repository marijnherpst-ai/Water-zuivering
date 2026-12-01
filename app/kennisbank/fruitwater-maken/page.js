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
  alternates: { canonical: '/kennisbank/fruitwater-maken' },
  title: "Fruitwater maken: 12 combinaties voor water met een smaakje",
  description:
    "Fruitwater maken is makkelijk. 12 lekkere combinaties met fruit, groente en kruiden, hoeveel je gebruikt, hoe lang je het laat trekken en bewaart.",
  openGraph: {
    title: "Fruitwater maken: 12 combinaties voor water met een smaakje",
    description: "Zo maak je fruitwater of water met een smaakje: 12 combinaties, de juiste verhoudingen, trektijd, bewaren en tips voor kinderen.",
    url: 'https://www.water-zuivering.nl/kennisbank/fruitwater-maken',
    images: ['/assets/img/glas-water.webp'],
  },
};

const FAQ = [
  ['Hoeveel fruit doe je in een liter water?', 'Ongeveer een handvol. Gebruik minder bij sterke smaken zoals gember, citroen of grapefruit.'],
  ['Hoe lang moet fruitwater trekken?', 'Minstens een half uur in de koelkast. Hoe langer het trekt, hoe sterker de smaak.'],
  ['Hoe lang is fruitwater houdbaar?', 'Bewaar het in de koelkast en drink het binnen een dag op. Haal het fruit eruit als je het water langer wilt bewaren.'],
  ['Is fruitwater gezond?', 'Ja. Zonder toegevoegde suiker telt het als water. Het Voedingscentrum rekent water met een smaakje tot de Schijf van Vijf.'],
  ['Kun je bevroren fruit gebruiken?', 'Ja. Bevroren fruit geeft net zo goed smaak en houdt het water meteen koud.'],
  ['Kun je het fruit opeten?', 'Ja, maar het is na een paar uur in water wel zachter en minder smaakvol.'],
  ['Kun je fruitwater bijvullen?', 'Eén keer. Daarna is de meeste smaak uit het fruit.'],
  ['Is fruitwater goed voor kinderen?', 'Ja, het is een goed alternatief voor limonade en sap. Voeg geen suiker of siroop toe.'],
];

export default function Page() {
  return (
    <>
      <ArticleSchema
        headline="Fruitwater maken: 12 combinaties voor water met een smaakje"
        description="Zo maak je fruitwater of water met een smaakje: 12 combinaties, de juiste verhoudingen, trektijd, bewaren en tips voor kinderen."
        image="https://www.water-zuivering.nl/assets/img/glas-water.webp"
        url="https://www.water-zuivering.nl/kennisbank/fruitwater-maken"
        datePublished="2026-11-23"
        dateModified="2026-11-23"
      />
      <BreadcrumbSchema
        items={[
          { name: 'Home', url: 'https://www.water-zuivering.nl/' },
          { name: 'Kennisbank', url: 'https://www.water-zuivering.nl/kennisbank' },
          { name: "Fruitwater maken", url: 'https://www.water-zuivering.nl/kennisbank/fruitwater-maken' },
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
              Fruitwater maken: 12 combinaties voor water met een smaakje
            </h1>
            <p className="mt-5 text-dim text-lg">
              Vind je gewoon water saai? Met een paar stukjes fruit, groente of verse kruiden maak je in een paar minuten <strong className="text-ink">fruitwater</strong>: water met een smaakje, zonder suiker en zonder kleurstoffen. Hier vind je 12 combinaties die echt werken, de juiste verhoudingen, hoe lang je het laat trekken en hoe lang je het kunt bewaren.
            </p>
            <KortAntwoord bron={{ naam: "Voedingscentrum: Schijf van Vijf-vak water, thee en koffie", url: "https://www.voedingscentrum.nl/nl/gezond-eten-met-de-schijf-van-vijf/wat-staat-in-de-schijf-van-vijf-en-wat-niet/water-thee-en-koffie.aspx" }}>
              Voor een liter fruitwater heb je ongeveer een handvol fruit, groente of kruiden nodig. Snijd alles in stukjes of plakjes, doe het in een kan met koud water en laat het minstens een half uur trekken in de koelkast. Het Voedingscentrum rekent water met een smaakje tot de Schijf van Vijf, zolang er geen suiker in zit.
            </KortAntwoord>
            <AuteurRegel bijgewerkt="23 november 2026" />
          </div>
        </section>

        <section className="relative bg-surface border-y border-edge">
          <div className="max-w-4xl mx-auto px-6 py-16 md:py-20">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-dark">Basis</span>
            <h2 className="mt-3 font-display text-2xl md:text-3xl font-extrabold tracking-tight">Zo maak je fruitwater: de basis</h2>
            <p className="mt-4 text-dim leading-relaxed">
              Je hebt alleen een kan of karaf, koud water en je ingrediënten nodig. Een speciale fles met een infuser is handig, maar niet nodig.
            </p>
            <ol className="mt-4 space-y-2 text-dim leading-relaxed list-decimal pl-5">
              <li><strong className="text-ink">Was het fruit en de kruiden goed</strong>, zeker als de schil in het water komt.</li>
              <li><strong className="text-ink">Snijd alles in dunne plakjes of kleine stukjes.</strong> Hoe kleiner, hoe sneller de smaak in het water trekt.</li>
              <li><strong className="text-ink">Kneus de kruiden even</strong> tussen je vingers. Dan komt de smaak beter vrij.</li>
              <li><strong className="text-ink">Doe alles in de kan en vul aan met een liter koud water.</strong></li>
              <li><strong className="text-ink">Laat het minstens een half uur trekken in de koelkast.</strong> Direct drinken kan ook, maar dan proef je minder.</li>
            </ol>
            <p className="mt-4 text-dim leading-relaxed">
              Gebruik geen heet water. Dat maakt het fruit papperig en het water troebel.
            </p>
          </div>
        </section>

        <section className="relative">
          <div className="max-w-4xl mx-auto px-6 py-16 md:py-20">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-dark">Combinaties</span>
            <h2 className="mt-3 font-display text-2xl md:text-3xl font-extrabold tracking-tight">12 lekkere combinaties voor fruitwater</h2>
            <p className="mt-4 text-dim leading-relaxed">
              Per liter water. Begin met deze hoeveelheden en pas ze aan je eigen smaak aan.
            </p>
            <div className="mt-6 overflow-x-auto rounded-2xl border border-edge bg-white">
              <table className="w-full text-sm text-left">
                <thead className="bg-surface text-ink"><tr><th scope="col" className="px-4 py-3 font-semibold">Combinatie</th><th scope="col" className="px-4 py-3 font-semibold">Wat je per liter nodig hebt</th><th scope="col" className="px-4 py-3 font-semibold">Smaak</th></tr></thead>
                <tbody>
                  <tr className="border-t border-edge"><td className="px-4 py-3 align-top font-semibold text-ink">Komkommer en munt</td><td className="px-4 py-3 align-top text-dim">¼ komkommer en 2 takjes munt</td><td className="px-4 py-3 align-top text-dim">Fris, bijna zonder zuur</td></tr>
                  <tr className="border-t border-edge"><td className="px-4 py-3 align-top font-semibold text-ink">Citroen en munt</td><td className="px-4 py-3 align-top text-dim">½ citroen en 2 takjes munt</td><td className="px-4 py-3 align-top text-dim">Fris en zurig</td></tr>
                  <tr className="border-t border-edge"><td className="px-4 py-3 align-top font-semibold text-ink">Aardbei en basilicum</td><td className="px-4 py-3 align-top text-dim">6 aardbeien en een paar blaadjes basilicum</td><td className="px-4 py-3 align-top text-dim">Zoet en kruidig</td></tr>
                  <tr className="border-t border-edge"><td className="px-4 py-3 align-top font-semibold text-ink">Watermeloen en munt</td><td className="px-4 py-3 align-top text-dim">Een flinke plak watermeloen en 2 takjes munt</td><td className="px-4 py-3 align-top text-dim">Zoet en zomers</td></tr>
                  <tr className="border-t border-edge"><td className="px-4 py-3 align-top font-semibold text-ink">Sinaasappel en blauwe bes</td><td className="px-4 py-3 align-top text-dim">½ sinaasappel en een handje blauwe bessen</td><td className="px-4 py-3 align-top text-dim">Zoet en fruitig</td></tr>
                  <tr className="border-t border-edge"><td className="px-4 py-3 align-top font-semibold text-ink">Appel en kaneel</td><td className="px-4 py-3 align-top text-dim">½ appel en 1 kaneelstokje</td><td className="px-4 py-3 align-top text-dim">Warm en zacht</td></tr>
                  <tr className="border-t border-edge"><td className="px-4 py-3 align-top font-semibold text-ink">Ananas en limoen</td><td className="px-4 py-3 align-top text-dim">Een paar stukjes ananas en ½ limoen</td><td className="px-4 py-3 align-top text-dim">Tropisch</td></tr>
                  <tr className="border-t border-edge"><td className="px-4 py-3 align-top font-semibold text-ink">Gember en sinaasappel</td><td className="px-4 py-3 align-top text-dim">Een duimpje gember in plakjes en ½ sinaasappel</td><td className="px-4 py-3 align-top text-dim">Pittig</td></tr>
                  <tr className="border-t border-edge"><td className="px-4 py-3 align-top font-semibold text-ink">Framboos en limoen</td><td className="px-4 py-3 align-top text-dim">Een handje frambozen en ½ limoen</td><td className="px-4 py-3 align-top text-dim">Zoetzuur</td></tr>
                  <tr className="border-t border-edge"><td className="px-4 py-3 align-top font-semibold text-ink">Peer en rozemarijn</td><td className="px-4 py-3 align-top text-dim">½ peer en 1 takje rozemarijn</td><td className="px-4 py-3 align-top text-dim">Zacht en kruidig</td></tr>
                  <tr className="border-t border-edge"><td className="px-4 py-3 align-top font-semibold text-ink">Grapefruit en tijm</td><td className="px-4 py-3 align-top text-dim">Een paar partjes grapefruit en 2 takjes tijm</td><td className="px-4 py-3 align-top text-dim">Bitterfris</td></tr>
                  <tr className="border-t border-edge"><td className="px-4 py-3 align-top font-semibold text-ink">Citroen, sinaasappel, komkommer en munt</td><td className="px-4 py-3 align-top text-dim">½ citroen, ½ sinaasappel, ⅙ komkommer en 2 takjes munt</td><td className="px-4 py-3 align-top text-dim">Het recept van het Voedingscentrum</td></tr>
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-dim leading-relaxed">
              De laatste combinatie gebruikt het Voedingscentrum zelf in een recept voor scholen. Meer over citroen in water, en wat het met je tanden doet, lees je bij <Link href="/kennisbank/water-met-citroen" className="underline hover:text-ink">water met citroen</Link>.
            </p>
          </div>
        </section>

        <section className="relative bg-surface border-y border-edge">
          <div className="max-w-4xl mx-auto px-6 py-16 md:py-20">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-dark">Bewaren</span>
            <h2 className="mt-3 font-display text-2xl md:text-3xl font-extrabold tracking-tight">Hoe lang kun je fruitwater bewaren?</h2>
            <p className="mt-4 text-dim leading-relaxed">
              Fruitwater is het lekkerst op de dag dat je het maakt. Zet de kan in de koelkast en drink hem binnen een dag op. Na een tijdje wordt het fruit zacht, en schillen van citrusvruchten kunnen het water bitter maken.
            </p>
            <ul className="mt-4 space-y-2 text-dim leading-relaxed list-disc pl-5">
              <li><strong className="text-ink">Haal het fruit eruit</strong> als je het water langer wilt bewaren. Dan blijft de smaak goed en wordt het niet bitter.</li>
              <li><strong className="text-ink">Bijvullen kan één keer.</strong> Daarna is de smaak eruit.</li>
              <li><strong className="text-ink">Neem je het mee in een bidon?</strong> Drink het dan dezelfde dag op en spoel de fles daarna goed om.</li>
            </ul>
            <p className="mt-4 text-dim leading-relaxed">
              Hoe lang gewoon water goed blijft, lees je bij <Link href="/kennisbank/kraanwater-bewaren" className="underline hover:text-ink">kraanwater bewaren</Link>.
            </p>
          </div>
        </section>

        <section className="relative">
          <div className="max-w-4xl mx-auto px-6 py-16 md:py-20">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-dark">Kinderen</span>
            <h2 className="mt-3 font-display text-2xl md:text-3xl font-extrabold tracking-tight">Fruitwater voor kinderen</h2>
            <p className="mt-4 text-dim leading-relaxed">
              Fruitwater is een goede manier om kinderen meer water te laten drinken in plaats van limonade of sap. Een paar tips:
            </p>
            <ul className="mt-4 space-y-2 text-dim leading-relaxed list-disc pl-5">
              <li>Laat kinderen zelf hun combinatie kiezen en het fruit in de kan doen.</li>
              <li>Gebruik vrolijke kleuren, zoals aardbei, blauwe bes of sinaasappel.</li>
              <li>Bevroren fruit werkt ook, en houdt het water meteen koud.</li>
              <li>Voeg geen suiker of siroop toe. Dan is het geen water meer, maar limonade.</li>
            </ul>
          </div>
        </section>

        <section className="relative bg-surface border-y border-edge">
          <div className="max-w-4xl mx-auto px-6 py-16 md:py-20">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-dark">Varianten</span>
            <h2 className="mt-3 font-display text-2xl md:text-3xl font-extrabold tracking-tight">Met of zonder bubbels</h2>
            <p className="mt-4 text-dim leading-relaxed">
              Fruitwater kan ook met bruisend water. Doe het fruit dan eerst in de kan met een klein beetje plat water, laat het trekken en vul vlak voor het drinken aan met bruisend water. Zo blijven de bubbels beter. Het verschil tussen soorten bruisend water lees je bij <Link href="/kennisbank/bruisend-water" className="underline hover:text-ink">bruisend water</Link>.
            </p>
          </div>
        </section>

        <section className="relative">
          <div className="max-w-4xl mx-auto px-6 py-16 md:py-20">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-dark">Water</span>
            <h2 className="mt-3 font-display text-2xl md:text-3xl font-extrabold tracking-tight">Het geheim: begin met lekker water</h2>
            <p className="mt-4 text-dim leading-relaxed">
              Fruitwater smaakt zo goed als het water waarmee je het maakt. Nederlands kraanwater is veilig, maar de smaak verschilt per regio. Proef je kalk of een bijsmaak, dan valt dat in fruitwater extra op. Met een <Link href="/osmose-waterfilter" className="underline hover:text-ink">osmose waterfilter</Link> tap je neutraal smakend water uit je eigen keukenkraan, de perfecte basis voor fruitwater.
            </p>
          </div>
        </section>


        <section className="relative">
          <div className="max-w-4xl mx-auto px-6 py-16 md:py-20">
            <div className="text-center">
              <span className="text-xs font-bold uppercase tracking-widest text-amber-dark">Vragen</span>
              <h2 className="mt-3 font-display text-2xl md:text-3xl font-extrabold tracking-tight">Veelgestelde vragen over fruitwater</h2>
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
                <li><a href="https://www.voedingscentrum.nl/nl/zwanger-en-kind/eten-4-12/wat-geef-ik-mijn-kind-te-drinken-4-13-jaar-.aspx" target="_blank" rel="noopener noreferrer" className="underline hover:text-ink">Voedingscentrum: wat geef ik mijn kind te drinken? (4 t/m 12 jaar)</a></li>
                <li><a href="https://www.voedingscentrum.nl/encyclopedie/water.aspx" target="_blank" rel="noopener noreferrer" className="underline hover:text-ink">Voedingscentrum: water</a></li>
              </ul>
            </div>
          </div>
        </section>

        <section className="relative bg-ink text-white overflow-hidden">
          <div className="glow w-[420px] h-[420px] bg-amber/15 -top-32 -right-32" />
          <div className="relative max-w-3xl mx-auto px-6 py-16 md:py-24 text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-amber">Volgende stap</span>
            <h2 className="mt-3 font-display text-2xl md:text-3xl font-extrabold tracking-tight">De beste basis voor fruitwater, uit je eigen kraan</h2>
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
