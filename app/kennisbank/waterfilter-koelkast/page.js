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
  alternates: { canonical: '/kennisbank/waterfilter-koelkast' },
  title: "Waterfilter koelkast: wat doet het en wanneer vervangen?",
  description:
    "Hoe het waterfilter in een koelkast met waterdispenser werkt, wat het wel en niet tegenhoudt, wanneer je het vervangt en wat het per jaar kost.",
  openGraph: {
    title: "Waterfilter koelkast: wat doet het en wanneer vervangen?",
    description: "Alles over het waterfilter in je koelkast: wat het filtert, hoe vaak je het vervangt, wat het kost, hoe je de dispenser schoon houdt en wanneer een ander filter beter past.",
    url: 'https://www.water-zuivering.nl/kennisbank/waterfilter-koelkast',
    images: ['/assets/img/glas-water.webp'],
  },
};

const FAQ = [
  ['Hoe vaak moet het waterfilter van een koelkast vervangen worden?', 'Ongeveer elke zes maanden, adviseert Beko. Bij veel gebruik eerder. Veel koelkasten geven met een lampje aan wanneer het tijd is.'],
  ['Wat gebeurt er als je het koelkastfilter niet vervangt?', 'Het filter raakt vol. Het water stroomt dan langzamer, en het filter houdt minder tegen. Een verstopt filter is een veelvoorkomende oorzaak van een dispenser die weinig water geeft.'],
  ['Kan een koelkast met waterdispenser zonder filter?', 'Dat verschilt per model. Bij sommige koelkasten moet er altijd een filter of een speciale dop in zitten. Kijk in de handleiding wat bij jouw koelkast kan.'],
  ['Haalt een koelkastfilter kalk uit het water?', 'Nee. Een koolfilter laat de mineralen kalk en magnesium gewoon door.'],
  ['Haalt een koelkastfilter PFAS uit het water?', 'Niet elk filter. Kijk naar de certificering van jouw filter. Een osmosesysteem haalt PFAS grotendeels weg.'],
  ['Waar zit het waterfilter van mijn koelkast?', 'Meestal binnenin, boven of onder in de koelruimte, of als los filter in de waterslang achter de koelkast. De handleiding laat de plek zien.'],
  ['Moet je doorspoelen na het vervangen van het filter?', 'Ja. Laat een paar liter water door de dispenser lopen tot het helder is. Zo gaat ook de lucht uit de leiding.'],
  ['Mag je een namaakfilter gebruiken?', 'Het kan, maar fabrikanten raden originele filters aan. Een ander filter moet passen bij jouw typenummer. Kijk ook welke certificering het heeft.'],
];

export default function Page() {
  return (
    <>
      <ArticleSchema
        headline="Waterfilter koelkast: wat doet het en wanneer vervangen?"
        description="Alles over het waterfilter in je koelkast: wat het filtert, hoe vaak je het vervangt, wat het kost, hoe je de dispenser schoon houdt en wanneer een ander filter beter past."
        image="https://www.water-zuivering.nl/assets/img/glas-water.webp"
        url="https://www.water-zuivering.nl/kennisbank/waterfilter-koelkast"
        datePublished="2026-11-23"
        dateModified="2026-11-23"
      />
      <BreadcrumbSchema
        items={[
          { name: 'Home', url: 'https://www.water-zuivering.nl/' },
          { name: 'Kennisbank', url: 'https://www.water-zuivering.nl/kennisbank' },
          { name: "Waterfilter koelkast", url: 'https://www.water-zuivering.nl/kennisbank/waterfilter-koelkast' },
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
              Waterfilter koelkast: wat doet het en wanneer vervang je het?
            </h1>
            <p className="mt-5 text-dim text-lg">
              Een koelkast met waterdispenser geeft koud water en ijsblokjes zonder dat je naar de kraan loopt. In die koelkast zit bijna altijd een <strong className="text-ink">waterfilter</strong>. Maar wat houdt zo’n koelkastfilter eigenlijk tegen, hoe vaak moet het eruit en wat kost dat? Hier lees je het allemaal, plus waar je op let als je echt zuiver drinkwater wilt.
            </p>
            <KortAntwoord bron={{ naam: "Beko: hoe vaak moet ik het waterfilter in mijn koelkast vervangen?", url: "https://www.beko.com/be-nl/Ondersteuning/koelvriescombinatie--reinigen--veelgestelde-vragen/hoe-vaak-moet-ik-het-waterfilter-in-mijn-koelkast-vervangen-voor-modellen-aangesloten-op-de-waterleiding" }}>
              Het waterfilter in een koelkast is meestal een koolfilter. Het verbetert vooral de smaak en geur van het water en houdt chloor en vuildeeltjes tegen. Sommige filters zijn ook gecertificeerd voor lood. Beko adviseert het filter ongeveer elke zes maanden te vervangen, en veel koelkasten geven met een lampje aan wanneer het zover is.
            </KortAntwoord>
            <AuteurRegel bijgewerkt="23 november 2026" />
          </div>
        </section>

        <section className="relative bg-surface border-y border-edge">
          <div className="max-w-4xl mx-auto px-6 py-16 md:py-20">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-dark">Zo werkt het</span>
            <h2 className="mt-3 font-display text-2xl md:text-3xl font-extrabold tracking-tight">Hoe werkt een koelkast met waterdispenser?</h2>
            <p className="mt-4 text-dim leading-relaxed">
              Een koelkast met waterdispenser is aangesloten op de koudwaterleiding. Het water loopt eerst door een filter, dan door een koelreservoir of leiding in de koelkast, en komt daarna uit het tappunt in de deur of in de ijsblokjesmaker.
            </p>
            <p className="mt-4 text-dim leading-relaxed">
              Het filter zit op een van deze plekken:
            </p>
            <ul className="mt-4 space-y-2 text-dim leading-relaxed list-disc pl-5">
              <li><strong className="text-ink">Binnenin de koelkast</strong>, vaak rechts- of linksboven in de koelruimte of achter een klepje onderin.</li>
              <li><strong className="text-ink">Buiten de koelkast</strong>, als los filter in de waterslang tussen de kraan en de koelkast. Dit heet een extern filter.</li>
            </ul>
            <p className="mt-4 text-dim leading-relaxed">
              Weet je niet waar het filter zit? Dat staat in de handleiding van je koelkast.
            </p>
          </div>
        </section>

        <section className="relative">
          <div className="max-w-4xl mx-auto px-6 py-16 md:py-20">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-dark">Wat het filtert</span>
            <h2 className="mt-3 font-display text-2xl md:text-3xl font-extrabold tracking-tight">Wat haalt een koelkastfilter uit het water?</h2>
            <p className="mt-4 text-dim leading-relaxed">
              Een koelkastfilter is bijna altijd een <strong className="text-ink">koolfilter</strong>: een blok actieve kool waar het water doorheen loopt. Wat het precies tegenhoudt, verschilt per filter. Kijk daarom naar de certificering op de verpakking of in de productinformatie.
            </p>
            <div className="mt-6 overflow-x-auto rounded-2xl border border-edge bg-white">
              <table className="w-full text-sm text-left">
                <thead className="bg-surface text-ink"><tr><th scope="col" className="px-4 py-3 font-semibold">Certificering</th><th scope="col" className="px-4 py-3 font-semibold">Wat het betekent</th></tr></thead>
                <tbody>
                  <tr className="border-t border-edge"><td className="px-4 py-3 align-top font-semibold text-ink">NSF/ANSI 42</td><td className="px-4 py-3 align-top text-dim">Minder chloor en een betere smaak en geur</td></tr>
                  <tr className="border-t border-edge"><td className="px-4 py-3 align-top font-semibold text-ink">NSF/ANSI 53</td><td className="px-4 py-3 align-top text-dim">Minder van specifieke stoffen die schadelijk kunnen zijn, zoals lood. Per filter staat erbij welke stoffen getest zijn</td></tr>
                  <tr className="border-t border-edge"><td className="px-4 py-3 align-top font-semibold text-ink">NSF/ANSI 401</td><td className="px-4 py-3 align-top text-dim">Minder van bepaalde nieuwe stoffen, zoals sommige medicijnresten. Ook hier verschilt het per filter</td></tr>
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-dim leading-relaxed">
              Twee filters met bijna dezelfde naam kunnen anders gecertificeerd zijn. Zo heeft de ene uitvoering van een filter soms alleen NSF/ANSI 42, en een andere uitvoering ook NSF/ANSI 53. Controleer dus altijd het exacte typenummer.
            </p>
            <h3 className="mt-8 font-display text-xl font-bold text-ink">Wat een koelkastfilter niet doet</h3>
            <p className="mt-4 text-dim leading-relaxed">
              Een koolfilter houdt geen kalk tegen: de mineralen gaan er gewoon doorheen. Ook stoffen als PFAS worden niet door elk koelkastfilter verwijderd. Wil je die grotendeels uit je water halen, dan heb je een <Link href="/osmose-waterfilter" className="underline hover:text-ink">osmose waterfilter</Link> nodig, dat werkt met een membraan in plaats van alleen kool. Wat er in jouw postcode gemeten is, zie je met de <Link href="/pfas-check" className="underline hover:text-ink">PFAS-check</Link>.
            </p>
          </div>
        </section>

        <section className="relative bg-surface border-y border-edge">
          <div className="max-w-4xl mx-auto px-6 py-16 md:py-20">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-dark">Vervangen</span>
            <h2 className="mt-3 font-display text-2xl md:text-3xl font-extrabold tracking-tight">Hoe vaak vervang je het waterfilter van je koelkast?</h2>
            <p className="mt-4 text-dim leading-relaxed">
              Beko adviseert het filter ongeveer <strong className="text-ink">elke zes maanden</strong> te vervangen. Gebruik je de dispenser en ijsblokjesmaker veel, dan kan het eerder nodig zijn. Veel koelkasten hebben een lampje dat aangeeft wanneer het filter op is. Bij Samsung kleurt dat lampje rood.
            </p>
            <p className="mt-4 text-dim leading-relaxed">
              Wacht niet te lang. Een vol filter laat het water langzamer door, en een verstopt filter is volgens Coolblue een veelvoorkomende oorzaak van een dispenser die weinig water geeft.
            </p>
            <h3 className="mt-8 font-display text-xl font-bold text-ink">Zo vervang je het filter</h3>
            <ol className="mt-4 space-y-2 text-dim leading-relaxed list-decimal pl-5">
              <li><strong className="text-ink">Draai de watertoevoer naar de koelkast dicht.</strong> Leg een handdoek of bakje onder het filter.</li>
              <li><strong className="text-ink">Haal het oude filter eruit.</strong> Meestal draai je het een kwartslag los of klik je het los.</li>
              <li><strong className="text-ink">Plaats het nieuwe filter.</strong> Draai of druk het vast tot het klikt. Bij een extern filter druk je de slang aan beide kanten goed in.</li>
              <li><strong className="text-ink">Zet de watertoevoer weer open</strong> en controleer of er niets lekt.</li>
              <li><strong className="text-ink">Spoel door.</strong> Laat een paar liter water door de dispenser lopen tot het helder is. Daarmee gaat ook de lucht uit de leiding.</li>
              <li><strong className="text-ink">Reset het lampje</strong> op het bedieningspaneel, zoals in je handleiding staat.</li>
            </ol>
          </div>
        </section>

        <section className="relative">
          <div className="max-w-4xl mx-auto px-6 py-16 md:py-20">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-dark">Kosten</span>
            <h2 className="mt-3 font-display text-2xl md:text-3xl font-extrabold tracking-tight">Wat kost een waterfilter voor de koelkast?</h2>
            <p className="mt-4 text-dim leading-relaxed">
              Een vervangend filter kost meestal enkele tientjes. Coolblue verkoopt bijvoorbeeld een filter voor Amerikaanse koelkasten met een extern filter voor €29,99. Originele filters van het merk van je koelkast zijn vaak duurder.
            </p>
            <div className="mt-6 overflow-x-auto rounded-2xl border border-edge bg-white">
              <table className="w-full text-sm text-left">
                <thead className="bg-surface text-ink"><tr><th scope="col" className="px-4 py-3 font-semibold">Filter vervangen</th><th scope="col" className="px-4 py-3 font-semibold">Kosten per jaar bij €30 per filter</th></tr></thead>
                <tbody>
                  <tr className="border-t border-edge"><td className="px-4 py-3 align-top font-semibold text-ink">Elke 6 maanden (advies)</td><td className="px-4 py-3 align-top text-dim">ongeveer €60</td></tr>
                  <tr className="border-t border-edge"><td className="px-4 py-3 align-top font-semibold text-ink">Elke 4 maanden (veel gebruik)</td><td className="px-4 py-3 align-top text-dim">ongeveer €90</td></tr>
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-dim leading-relaxed">
              Fabrikanten raden aan originele filters te gebruiken, omdat goedkope namaakfilters niet altijd goed passen of minder goed filteren. Kies je een ander merk, kijk dan of het voor jouw typenummer gemaakt is en welke certificering het heeft.
            </p>
          </div>
        </section>

        <section className="relative bg-surface border-y border-edge">
          <div className="max-w-4xl mx-auto px-6 py-16 md:py-20">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-dark">Schoon houden</span>
            <h2 className="mt-3 font-display text-2xl md:text-3xl font-extrabold tracking-tight">Houd de dispenser zelf ook schoon</h2>
            <p className="mt-4 text-dim leading-relaxed">
              Een nieuw filter helpt weinig als het tappunt vuil is. Op en rond het tuitje van de dispenser kan zich vuil en vocht ophopen. Zo houd je het fris:
            </p>
            <ul className="mt-4 space-y-2 text-dim leading-relaxed list-disc pl-5">
              <li>Veeg het tappunt en het opvangbakje regelmatig schoon met een sopje en droog het af.</li>
              <li>Ben je een tijd weg geweest? Laat dan eerst een paar glazen water weglopen voordat je drinkt.</li>
              <li>Smaakt of ruikt het water vreemd, ook met een nieuw filter? Kijk dan in de handleiding hoe je de leiding doorspoelt, of bekijk de tips bij <Link href="/kennisbank/kraanwater-smaak-en-geur" className="underline hover:text-ink">kraanwater smaakt of ruikt raar</Link>.</li>
            </ul>
          </div>
        </section>

        <section className="relative">
          <div className="max-w-4xl mx-auto px-6 py-16 md:py-20">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-dark">Alternatief</span>
            <h2 className="mt-3 font-display text-2xl md:text-3xl font-extrabold tracking-tight">Koelkastfilter of filter op je kraan?</h2>
            <p className="mt-4 text-dim leading-relaxed">
              Een koelkastfilter is handig als je vooral koud water en ijsblokjes wilt. Het filtert alleen het water dat door de koelkast gaat. Het water uit je keukenkraan, waarmee je kookt, thee zet en je karaf vult, blijft ongefilterd.
            </p>
            <div className="mt-6 overflow-x-auto rounded-2xl border border-edge bg-white">
              <table className="w-full text-sm text-left">
                <thead className="bg-surface text-ink"><tr><th scope="col" className="px-4 py-3 font-semibold"></th><th scope="col" className="px-4 py-3 font-semibold">Koelkastfilter</th><th scope="col" className="px-4 py-3 font-semibold">Osmosesysteem onder het aanrecht</th></tr></thead>
                <tbody>
                  <tr className="border-t border-edge"><td className="px-4 py-3 align-top font-semibold text-ink">Wat het filtert</td><td className="px-4 py-3 align-top text-dim">Vooral smaak, geur en chloor. Per filter soms meer, zoals lood</td><td className="px-4 py-3 align-top text-dim">Ook kalk en sporen van PFAS en medicijnresten grotendeels</td></tr>
                  <tr className="border-t border-edge"><td className="px-4 py-3 align-top font-semibold text-ink">Waar je het water tapt</td><td className="px-4 py-3 align-top text-dim">Alleen uit de koelkastdeur</td><td className="px-4 py-3 align-top text-dim">Uit je eigen keukenkraan, voor drinken en koken</td></tr>
                  <tr className="border-t border-edge"><td className="px-4 py-3 align-top font-semibold text-ink">Temperatuur</td><td className="px-4 py-3 align-top text-dim">Koud</td><td className="px-4 py-3 align-top text-dim">Op kraantemperatuur. Koud zetten kan in een karaf in de koelkast</td></tr>
                  <tr className="border-t border-edge"><td className="px-4 py-3 align-top font-semibold text-ink">Onderhoud</td><td className="px-4 py-3 align-top text-dim">Filter ongeveer elke zes maanden</td><td className="px-4 py-3 align-top text-dim">Drie filters met elk een eigen interval</td></tr>
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-dim leading-relaxed">
              Het een sluit het ander niet uit. Wie een <Link href="/osmose-waterfilter" className="underline hover:text-ink">osmosesysteem</Link> heeft, kan gefilterd water uit de kraan in een karaf in de koelkast zetten. Meer manieren om thuis koud water te tappen lees je bij <Link href="/kennisbank/waterkoeler-thuis" className="underline hover:text-ink">waterkoeler thuis</Link>, en hoe lang water goed blijft bij <Link href="/kennisbank/kraanwater-bewaren" className="underline hover:text-ink">kraanwater bewaren</Link>.
            </p>
          </div>
        </section>


        <section className="relative">
          <div className="max-w-4xl mx-auto px-6 py-16 md:py-20">
            <div className="text-center">
              <span className="text-xs font-bold uppercase tracking-widest text-amber-dark">Vragen</span>
              <h2 className="mt-3 font-display text-2xl md:text-3xl font-extrabold tracking-tight">Veelgestelde vragen over het waterfilter in je koelkast</h2>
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
                <li><a href="https://www.beko.com/be-nl/Ondersteuning/koelvriescombinatie--reinigen--veelgestelde-vragen/hoe-vaak-moet-ik-het-waterfilter-in-mijn-koelkast-vervangen-voor-modellen-aangesloten-op-de-waterleiding" target="_blank" rel="noopener noreferrer" className="underline hover:text-ink">Beko: hoe vaak moet ik het waterfilter in mijn koelkast vervangen?</a></li>
                <li><a href="https://www.coolblue.nl/advies/waterfilter-vervangen.html" target="_blank" rel="noopener noreferrer" className="underline hover:text-ink">Coolblue: hoe vervang je het waterfilter van een koelkast?</a></li>
                <li><a href="https://www.coolblue.nl/advies/tips-dispenser-probleem-oplossen.html" target="_blank" rel="noopener noreferrer" className="underline hover:text-ink">Coolblue: tips als de dispenser van je koelkast niet werkt</a></li>
                <li><a href="https://ushl.samsung.com/nl/support/home-appliances/hoe-vervang-ik-het-waterfilter-voor-mijn-koelkast" target="_blank" rel="noopener noreferrer" className="underline hover:text-ink">Samsung: hoe vervang ik het waterfilter voor mijn koelkast?</a></li>
                <li><a href="https://www.samsung.com/nl/home-appliance-accessories/-filter-haf-qin-haf-qin-exp" target="_blank" rel="noopener noreferrer" className="underline hover:text-ink">Samsung: waterfilter French Door HAF-QIN/EXP (productinformatie)</a></li>
              </ul>
            </div>
          </div>
        </section>

        <section className="relative bg-ink text-white overflow-hidden">
          <div className="glow w-[420px] h-[420px] bg-amber/15 -top-32 -right-32" />
          <div className="relative max-w-3xl mx-auto px-6 py-16 md:py-24 text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-amber">Volgende stap</span>
            <h2 className="mt-3 font-display text-2xl md:text-3xl font-extrabold tracking-tight">Gefilterd water uit je eigen kraan, niet alleen uit de koelkast</h2>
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
