import Image from 'next/image';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import RevealObserver from '@/components/RevealObserver';

export const metadata = {
  alternates: { canonical: '/kennisbank' },
  title: 'Kennisbank drinkwater, PFAS en osmose — Water-zuivering',
  description:
    'Alles wat je wilt weten over waterzuivering, osmosewater en drinkwater — in gewone taal uitgelegd.',
};

const ARTICLES = [
  {
    href: '/kennisbank/waterhardheid-testen',
    image: '/assets/img/een-kraan.jpg',
    category: 'Drinkwater',
    title: 'Waterhardheid testen: 4 manieren om het zelf te doen',
    excerpt: 'Teststrips, druppeltest, zeeptest of via je waterbedrijf, en zo lees je de uitslag in °dH.',
  },
  {
    href: '/kennisbank/kraanwater-frankrijk',
    image: '/assets/img/een-kraan.jpg',
    category: 'Drinkwater',
    title: 'Kraanwater Frankrijk: kun je het drinken?',
    excerpt: 'Wanneer het veilig is, wat eau non potable betekent en hoe je de chloorsmaak kwijtraakt.',
  },
  {
    href: '/kennisbank/waterfilter-koelkast',
    image: '/assets/img/glas-water.webp',
    category: 'Filters',
    title: 'Waterfilter koelkast: wat doet het en wanneer vervang je het?',
    excerpt: 'Wat het filter in een koelkast met waterdispenser tegenhoudt, hoe vaak je het vervangt en wat het kost.',
  },
  {
    href: '/kennisbank/water-met-citroen',
    image: '/assets/img/glas-water.webp',
    category: 'Drinkwater',
    title: 'Is water met citroen gezond? Dit klopt er wel en niet van',
    excerpt: 'Welke claims over citroenwater kloppen, en hoe je je tanden beschermt.',
  },
  {
    href: '/kennisbank/fruitwater-maken',
    image: '/assets/img/glas-water.webp',
    category: 'Drinkwater',
    title: 'Fruitwater maken: 12 combinaties voor water met een smaakje',
    excerpt: 'Lekkere combinaties, de juiste verhoudingen, trektijd en bewaren.',
  },
  {
    href: '/kennisbank/alkalisch-water',
    image: '/assets/img/glas-water.webp',
    category: 'Drinkwater',
    title: 'Alkalisch water: wat is het en heb je het nodig?',
    excerpt: 'Wat basisch water is, hoe het gemaakt wordt en wat onafhankelijke bronnen zeggen over de gezondheid.',
  },
  {
    href: '/kennisbank/kraanwater-smaak-en-geur',
    image: '/assets/img/een-kraan.jpg',
    category: 'Drinkwater',
    title: 'Kraanwater smaakt of ruikt raar: zo vind je de oorzaak',
    excerpt: 'Metaal, rotte eieren of muf: per smaak en geur de oorzaak en wat je zelf doet.',
  },
  {
    href: '/kennisbank/ramen-wassen-met-osmosewater',
    image: '/assets/img/een-kraan.jpg',
    category: 'Osmose',
    title: 'Ramen wassen met osmosewater: zo werkt het',
    excerpt: 'Waarom osmosewater geen strepen geeft, wat je nodig hebt en wat het kost.',
  },
  {
    href: '/kennisbank/waterfilter-zelf-maken',
    image: '/assets/img/een-kraan.jpg',
    category: 'Drinkwater',
    title: 'Waterfilter zelf maken: stappenplan en wat het niet kan',
    excerpt: 'Een filter van een petfles, zand en kool: wat het wel en niet doet en waarom je moet koken.',
  },
  {
    href: '/kennisbank/pfas-vrije-pannen',
    image: '/assets/img/kennisbank/pfas-in-kraanwater.png',
    category: 'PFAS',
    title: 'PFAS-vrije pannen: welke pan is echt zonder PFAS?',
    excerpt: 'Keramisch, gietijzer of rvs: welke pannen geen PFAS bevatten, wat PFOA-vrij betekent en hoe het zit met bakpapier.',
  },
  {
    href: '/kennisbank/legionella-voorkomen',
    image: '/assets/img/twee-kranen.jpg',
    category: 'Veiligheid',
    title: 'Legionella voorkomen thuis: douche, boiler en leidingwater',
    excerpt: 'Boiler op 60 graden, doorspoelen na vakantie en wat een legionella filter wel en niet doet.',
  },
  {
    href: '/kennisbank/kraanwater-bewaren',
    image: '/assets/img/glas-water.webp',
    category: 'Drinkwater',
    title: 'Kraanwater bewaren: hoe lang blijft het goed?',
    excerpt: 'In een glas, drinkfles, kan in de koelkast of als noodvoorraad: zo lang is kraanwater houdbaar.',
  },
  {
    href: '/kennisbank/kraanwater-temperatuur',
    image: '/assets/img/een-kraan.jpg',
    category: 'Drinkwater',
    title: 'Kraanwater temperatuur: hoe koud is water uit de kraan?',
    excerpt: 'Meestal 10 tot 15 graden: waarom het in de zomer warmer is en wat de grens van 25 graden betekent.',
  },
  {
    href: '/kennisbank/waterzuivering-nederland',
    image: '/assets/img/kennisbank/is-kraanwater-veilig.png',
    category: 'Waterkwaliteit',
    title: 'Waterzuivering: hoe werkt het in Nederland, stap voor stap',
    excerpt: 'Hoe een rioolwaterzuivering werkt en hoe van grond- en rivierwater kraanwater wordt gemaakt.',
  },
  {
    href: '/kennisbank/waterfilter-douche',
    image: '/assets/img/twee-kranen.jpg',
    category: 'Waterfilters',
    title: 'Waterfilter douche: werkt het tegen kalk en chloor?',
    excerpt: 'Wat een douchefilter doet met kalk, chloor en je huid in Nederland, en wanneer een ontharder beter is.',
  },
  {
    href: '/kennisbank/bruisend-water',
    image: '/assets/img/glas-water.webp',
    category: 'Drinkwater',
    title: 'Bruisend water: wat is het en is het gezond?',
    excerpt: 'Spuitwater, sodawater of mineraalwater met bubbels: het verschil, je tanden en zelf maken van kraanwater.',
  },
  {
    href: '/kennisbank/waterfles-met-filter',
    image: '/assets/img/filters-closeup.png',
    category: 'Waterfilters',
    title: 'Waterfles met filter: wat haalt hij uit je water?',
    excerpt: 'Koolfilter of membraan: wat een filterfles wel en niet tegenhoudt en hoe lang het filter meegaat.',
  },
  {
    href: '/kennisbank/bronwater',
    image: '/assets/img/glas-water.webp',
    category: 'Vergelijking',
    title: 'Bronwater: wat is het en is het beter dan kraanwater?',
    excerpt: 'Het verschil met mineraalwater, wat er in flessenwater zit en wat bronwater per jaar kost.',
  },
  {
    href: '/kennisbank/waterkoeler-thuis',
    image: '/assets/img/3-weg-kraan.png',
    category: 'Vergelijking',
    title: 'Waterkoeler thuis: met fles, op de leiding of een filterkraan?',
    excerpt: 'Kosten, gemak, hygiëne en waterkwaliteit van drie manieren om thuis water te tappen.',
  },
  {
    href: '/kennisbank/kraanwater-buitenland',
    image: '/assets/img/glas-water.webp',
    category: 'Waterkwaliteit',
    title: 'Kraanwater buitenland: in welke landen kun je het drinken?',
    excerpt: 'Per land wel of niet drinken, plus ijsblokjes, tandenpoetsen en water onderweg veilig maken.',
  },
  {
    href: '/kennisbank/water-zuiveren-noodsituatie',
    image: '/assets/img/een-kraan.jpg',
    category: 'Veiligheid',
    title: 'Water zuiveren in een noodsituatie: wat werkt echt?',
    excerpt: 'Koken, filteren en tabletten vergeleken, hoeveel water je bewaart en wat je doet bij een kookadvies.',
  },
  {
    href: '/kennisbank/wit-water-uit-de-kraan',
    image: '/assets/img/twee-kranen.jpg',
    category: 'Waterkwaliteit',
    title: 'Wit water uit de kraan: oorzaak en de glastest',
    excerpt: 'Lucht, kalk of iets anders? Met de glastest weet je het binnen een minuut.',
  },
  {
    href: '/kennisbank/medicijnresten-in-drinkwater',
    image: '/assets/img/filters-closeup.png',
    category: 'Waterkwaliteit',
    title: 'Medicijnresten in drinkwater en microplastics',
    excerpt: 'Wat RIVM en KWR echt meten in Nederlands kraanwater, en wat een filter tegenhoudt.',
  },
  {
    href: '/kennisbank/gedestilleerd-water-drinken',
    image: '/assets/img/mineraalfilter.jpg',
    category: 'Osmose',
    title: 'Gedestilleerd water drinken: kan dat en is het gezond?',
    excerpt: 'Gedestilleerd, gedemineraliseerd of osmosewater: het verschil en waarom mineralen ertoe doen.',
  },
  {
    href: '/kennisbank/wat-filtert-brita',
    image: '/assets/img/glas-water.webp',
    category: 'Vergelijking',
    title: 'Wat filtert Brita? Wat het filter wel en niet doet',
    excerpt: 'Chloor, kalk, lood en PFAS: wat de fabrikant opgeeft, wat het kost en wanneer osmose meer doet.',
  },
  {
    href: '/kennisbank/berkey-waterfilter',
    image: '/assets/img/countertop.png',
    category: 'Vergelijking',
    title: 'Waterfilter Berkey: hoe het werkt en wat het kan',
    excerpt: 'Hoe dit zwaartekrachtfilter werkt, wat wel en niet bewezen is en wat er in de VS speelt.',
  },
  {
    href: '/kennisbank/waterfilter-koffiemachine',
    image: '/assets/img/mineraalfilter.jpg',
    category: 'Praktisch',
    title: 'Waterfilter koffiemachine: is het nodig en wanneer?',
    excerpt: 'Wat een filter in je koffiemachine doet, hoe vaak je het vervangt en welk water het beste is.',
  },
  {
    href: '/kennisbank/drinkwater-rotterdam',
    image: '/assets/img/twee-kranen.jpg',
    category: 'Waterkwaliteit',
    title: 'Drinkwater Rotterdam: bron, PFAS en watertappunten',
    excerpt: 'Waar het Rotterdamse water vandaan komt, hoe het zit met PFAS en waar je gratis water tapt.',
  },
  {
    href: '/kennisbank/chloor-in-kraanwater',
    image: '/assets/img/een-kraan.jpg',
    category: 'Waterkwaliteit',
    title: 'Chloor in kraanwater: zit het erin in Nederland?',
    excerpt: 'Waarom Nederland drinkwater zonder chloor levert en wanneer het toch tijdelijk wordt gebruikt.',
  },
  {
    href: '/kennisbank/quooker-waterfilter',
    image: '/assets/img/twee-kranen.jpg',
    category: 'Waterfilters',
    title: 'Quooker waterfilter: wat filtert hij wel en niet?',
    excerpt: 'Het HiTAC- en CUBE-filter uitgelegd, hoe vaak je ze vervangt en wanneer osmose meer doet.',
  },
  {
    href: '/kennisbank/loden-leidingen',
    image: '/assets/img/een-kraan.jpg',
    category: 'Waterkwaliteit',
    title: "Loden leidingen: herkennen, risico's en vervangen",
    excerpt: 'Zo herken je loden leidingen, laat je je water testen en dit is het advies tot ze vervangen zijn.',
  },
  {
    href: '/kennisbank/ph-kraanwater',
    image: '/assets/img/mineraalfilter.jpg',
    category: 'Waterkwaliteit',
    title: 'pH kraanwater: wat is normaal in Nederland?',
    excerpt: 'De norm, echte meetwaarden, waarom kraanwater licht basisch is en wat osmose met de pH doet.',
  },
  {
    href: '/kennisbank/kraanwater-babyvoeding',
    image: '/assets/img/glas-water.webp',
    category: 'Gezondheid',
    title: 'Kraanwater voor babyvoeding: koken of niet?',
    excerpt: 'Het advies van het Voedingscentrum, stap voor stap, en wanneer je flessenwater gebruikt.',
  },
  {
    href: '/kennisbank/drinkwater-laten-testen',
    image: '/assets/img/cabinet-install.png',
    category: 'Waterkwaliteit',
    title: 'Drinkwater laten testen: waar, hoe en wat kost het?',
    excerpt: 'Gratis gegevens van je waterbedrijf, een loodtest van ongeveer 50 euro of een PFAS-test.',
  },
  {
    href: '/kennisbank/drinkwater-amsterdam',
    image: '/assets/img/glas-water.webp',
    category: 'Waterkwaliteit per stad',
    title: 'Drinkwater Amsterdam: bron, hardheid en PFAS',
    excerpt: 'Waar Waternet het water vandaan haalt, hoe zacht het is en wat de PFAS-cijfers zeggen.',
  },
  {
    href: '/kennisbank/drinkwater-dordrecht-zwijndrecht',
    image: '/assets/img/een-kraan.jpg',
    category: 'Waterkwaliteit per stad',
    title: 'Drinkwater Dordrecht en Zwijndrecht: PFAS en Chemours',
    excerpt: 'Biesbosch, diep grondwater, de PFAS-score en wat Chemours wel en niet met je kraanwater te maken heeft.',
  },
  {
    href: '/kennisbank/kraanwater-utrecht',
    image: '/assets/img/twee-kranen.jpg',
    category: 'Waterkwaliteit per stad',
    title: 'Kraanwater Utrecht: bronnen, PFAS en kwaliteit',
    excerpt: 'Zeven grondwaterbronnen, PFAS per wijk en wat er misging bij het kookadvies van 2025.',
  },
  {
    href: '/kennisbank/bruin-water-uit-de-kraan',
    image: '/assets/img/een-kraan.jpg',
    category: 'Waterkwaliteit',
    title: 'Bruin water uit de kraan: oorzaak en wat je doet',
    excerpt: 'Waar het vandaan komt, of je het kunt drinken en welk stappenplan je direct volgt.',
  },
  {
    href: '/kennisbank/osmosewater-kopen',
    image: '/assets/img/glas-water.webp',
    category: 'Koopgids',
    title: 'Osmosewater kopen: waar haal je het en wat kost het?',
    excerpt: 'Tappunt, aquariumwinkel of drogist: wat je koopt, wat het kost en wanneer zelf maken slimmer is.',
  },
  {
    href: '/kennisbank/wat-is-osmosewater',
    image: '/assets/img/glas-water.webp',
    category: 'Waterkwaliteit',
    title: 'Wat is osmosewater? Uitleg, gebruik en kosten',
    excerpt: 'Wat osmosewater is, of je het kan drinken, hoe je het maakt en wat het je eigenlijk kost.',
  },
  {
    href: '/kennisbank/waterontharder-vs-waterzuiveraar',
    image: '/assets/img/kennisbank/waterontharder-vs-waterzuiveraar.png',
    category: 'Vergelijking',
    title: 'Waterontharder of waterzuiveraar: het verschil',
    excerpt: 'Deze twee worden vaak door elkaar gehaald, maar ze doen iets heel anders. Wat past bij jou?',
  },
  {
    href: '/kennisbank/is-kraanwater-veilig',
    image: '/assets/img/kennisbank/is-kraanwater-veilig.png',
    category: 'Waterkwaliteit',
    title: 'Is Nederlands kraanwater veilig om te drinken?',
    excerpt: 'Nederland heeft strenge normen. Wat betekent dat precies, en wat valt er nog te verbeteren?',
  },
  {
    href: '/kennisbank/wat-kost-een-waterzuiveringssysteem',
    image: '/assets/img/kennisbank/wat-kost-een-waterzuiveringssysteem.png',
    category: 'Kosten',
    title: 'Wat kost een waterzuiveringssysteem?',
    excerpt: 'Aanschaf, installatie en onderhoud op een rij — en wat je ermee bespaart op flessenwater.',
  },
  {
    href: '/kennisbank/waterfilter-vervangen-hoe-vaak',
    image: '/assets/img/kennisbank/waterfilter-vervangen-hoe-vaak.png',
    category: 'Onderhoud',
    title: 'Hoe vaak moet je een waterfilter vervangen?',
    excerpt: 'Een simpele vuistregel, en wat er gebeurt als je het te lang uitstelt.',
  },
  {
    href: '/kennisbank/pfas-in-kraanwater',
    image: '/assets/img/kennisbank/pfas-in-kraanwater.png',
    category: 'Waterkwaliteit',
    title: 'PFAS in kraanwater: wat is het en hoe filter je het?',
    excerpt: 'Wat PFAS is, waar het vandaan komt en hoe je het effectief uit je drinkwater filtert.',
  },
  {
    href: '/kennisbank/kraanwater-vs-flessenwater',
    image: '/assets/img/kennisbank/kraanwater-vs-flessenwater.png',
    category: 'Vergelijking',
    title: 'Kraanwater vs. flessenwater: wat is voordeliger?',
    excerpt: 'Vergeleken op kosten, gemak en milieu-impact — met een eerlijke conclusie.',
  },
  {
    href: '/kennisbank/waterfilter-onder-de-gootsteen',
    image: '/assets/img/kennisbank/waterfilter-onder-de-gootsteen.png',
    category: 'Koopgids',
    title: 'Waterfilter onder de gootsteen: alles wat je moet weten',
    excerpt: 'Hoe het werkt, wat het kost en waar je op moet letten voor je een keuze maakt.',
  },
  {
    href: '/kennisbank/kalkaanslag-in-huis',
    image: '/assets/img/kennisbank/kalkaanslag-in-huis.png',
    category: 'Waterkwaliteit',
    title: 'Kalkaanslag in huis: oorzaak en oplossing',
    excerpt: 'Wat veroorzaakt kalkaanslag, welke schade richt het aan, en hoe voorkom je het?',
  },
  {
    href: '/kennisbank/3-weg-kraan-uitleg',
    image: '/assets/img/kennisbank/3-weg-kraan-uitleg.png',
    category: 'Product',
    title: 'Wat is een 3-weg kraan en heb je die nodig?',
    excerpt: 'Eén elegante kraan in plaats van twee. Wat doet hij, en wanneer is hij de moeite waard?',
  },
  {
    href: '/kennisbank/waterzuiveraar-installeren',
    image: '/assets/img/kennisbank/waterzuiveraar-installeren.png',
    category: 'Installatie',
    title: 'Waterzuiveraar laten installeren: hoe gaat dat?',
    excerpt: 'Van afspraak tot zuiver water, stap voor stap — meestal binnen één dag geregeld.',
  },
  {
    href: '/kennisbank/beste-waterfilter-voor-thuis',
    image: '/assets/img/glas-water.webp',
    category: 'Koopgids',
    title: 'Beste waterfilter voor thuis: vergelijking 2026',
    excerpt: 'Waterfilterkan, kraanfilter of osmosesysteem — eerlijk vergeleken op filtratie, gemak en kosten.',
  },
  {
    href: '/kennisbank/osmosewater-maken-thuis',
    image: '/assets/img/glas-water.webp',
    category: 'Uitleg',
    title: 'Osmosewater maken: kan dat gewoon thuis?',
    excerpt: 'Ja — met de juiste installatie is osmosewater maken net zo simpel als een kraan opendraaien.',
  },
  {
    href: '/kennisbank/wat-is-ro-water',
    image: '/assets/img/filters-closeup.png',
    category: 'Uitleg',
    title: 'Wat is RO-water en hoe werkt het?',
    excerpt: 'RO-water is water dat via omgekeerde osmose is gezuiverd. Hoe dat proces precies werkt.',
  },
  {
    href: '/kennisbank/omgekeerde-osmose-filter',
    image: '/assets/img/mineraalfilter.jpg',
    category: 'Uitleg',
    title: 'Omgekeerde osmose filter: hoe werkt het membraan?',
    excerpt: 'Het hart van elk osmosesysteem: een membraan van 0,0001 micron. Zo werkt het.',
  },
  {
    href: '/kennisbank/waterontharder-voor-en-nadelen',
    image: '/assets/img/kennisbank/waterontharder-vs-waterzuiveraar.png',
    category: 'Vergelijking',
    title: 'Waterontharder: voor- en nadelen op een rij',
    excerpt: 'Duidelijke voordelen tegen kalk, maar ook nadelen zoals zoutverbruik. Eerlijk op een rij.',
  },
  {
    href: '/kennisbank/waterontharder-zonder-afvoer',
    image: '/assets/img/systeem-liggend.png',
    category: 'Uitleg',
    title: 'Waterontharder zonder afvoer: hoe werkt dat?',
    excerpt: 'Een klassieke ontharder heeft altijd een afvoer nodig — wat de alternatieven wel en niet doen.',
  },
  {
    href: '/kennisbank/hoe-werkt-een-waterontharder',
    image: '/assets/img/kennisbank/kalkaanslag-in-huis.png',
    category: 'Uitleg',
    title: 'Hoe werkt een waterontharder?',
    excerpt: 'Ionenwisseling stap voor stap uitgelegd — en wat een ontharder juist niet doet.',
  },
  {
    href: '/kennisbank/drinkwaternormen-nederland',
    image: '/assets/img/kennisbank/is-kraanwater-veilig.png',
    category: 'Waterkwaliteit',
    title: 'Drinkwaternormen in Nederland: wat wordt er gecontroleerd?',
    excerpt: 'Nederlands kraanwater is streng gereguleerd. Wat valt er wel en niet onder de wet?',
  },
  {
    href: '/kennisbank/slechtste-kraanwater-nederland',
    image: '/assets/img/een-kraan.jpg',
    category: 'Waterkwaliteit',
    title: 'Is er "slechtste kraanwater" in Nederland? De feiten',
    excerpt: 'Verschillen tussen regio\'s zitten in smaak, niet in veiligheid. De feiten op een rij.',
  },
  {
    href: '/kennisbank/kraanwater-filteren',
    image: '/assets/img/twee-kranen.jpg',
    category: 'Koopgids',
    title: 'Kraanwater filteren: welke opties heb je?',
    excerpt: 'Van een simpele kan tot een compleet osmosesysteem — de opties op een rij.',
  },
  {
    href: '/kennisbank/waterontharder-aansluiten',
    image: '/assets/img/cabinet-install.png',
    category: 'Installatie',
    title: 'Waterontharder aansluiten: hoe gaat dat?',
    excerpt: 'Van aftakking tot afvoer — vier stappen die erbij komen kijken.',
  },
  {
    href: '/kennisbank/pfas-kaart-nederland',
    image: '/assets/img/kennisbank/pfas-in-kraanwater.png',
    category: 'Waterkwaliteit',
    title: 'PFAS kaart Nederland: zit het ook in jouw water?',
    excerpt: 'Hoe je de PFAS kaart leest, en hoe je zelf checkt wat het voor jouw gebied betekent.',
  },
  {
    href: '/kennisbank/pfas-vrij-water',
    image: '/assets/img/glas-water.webp',
    category: 'Waterkwaliteit',
    title: 'PFAS-vrij water: kan dat écht uit je eigen kraan?',
    excerpt: 'Wat "PFAS-vrij" precies betekent, en welke filtermethode er het dichtst bij komt.',
  },
  {
    href: '/kennisbank/pfos-pfoa-verschil',
    image: '/assets/img/filters-closeup.png',
    category: 'Waterkwaliteit',
    title: 'PFAS, PFOS en PFOA: wat is het verschil?',
    excerpt: 'Drie afkortingen die vaak door elkaar worden gebruikt — hier lees je het verschil.',
  },
  {
    href: '/kennisbank/osmosewater-tappunt',
    image: '/assets/img/twee-kranen.jpg',
    category: 'Product',
    title: 'Osmosewater tappunt: een apart kraantje, hoe werkt dat?',
    excerpt: 'Waarom osmosewater een eigen kraantje krijgt, en hoe de aansluiting werkt.',
  },
  {
    href: '/kennisbank/handelingskader-pfas-drinkwater',
    image: '/assets/img/kennisbank/is-kraanwater-veilig.png',
    category: 'Waterkwaliteit',
    title: 'Handelingskader PFAS: wat betekent dat voor je water?',
    excerpt: 'De term uit bouwnieuws uitgelegd, en wat het wel en niet zegt over je drinkwater.',
  },
];

export default function KennisbankPage() {
  return (
    <>
      <RevealObserver />
      <Header />

      <main>
        {/* HERO */}
        <section className="relative overflow-hidden">
          <div className="glow w-[480px] h-[480px] bg-amber/15 -top-40 -left-40" />
          <div className="relative max-w-3xl mx-auto px-6 py-16 md:py-24 text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-dark">Kennisbank</span>
            <h1 className="mt-3 font-display text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.1]">
              Alles over waterzuivering, in gewone taal
            </h1>
            <p className="mt-5 text-dim text-lg">
              Uitleg over drinkwaterkwaliteit, filtertechniek en osmosewater — zonder ingewikkeld jargon.
            </p>
          </div>
        </section>

        {/* ARTIKELEN */}
        <section className="relative bg-surface border-y border-edge overflow-hidden">
          <div className="max-w-6xl mx-auto px-6 py-16 md:py-24">
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {ARTICLES.map((article) => (
                <Link
                  key={article.href}
                  href={article.href}
                  className="group reveal cursor-pointer relative rounded-[2rem] card overflow-hidden flex flex-col hover:shadow-xl hover:-translate-y-1 transition-all"
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image src={article.image} alt={article.title} fill sizes="(min-width: 1024px) 33vw, 100vw" className="object-cover" />
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <span className="self-start inline-block rounded-full bg-amber/12 text-amber-dark text-[11px] font-bold uppercase tracking-wide px-3 py-1">{article.category}</span>
                    <h2 className="mt-4 font-display text-lg font-extrabold tracking-tight">{article.title}</h2>
                    <p className="mt-2 text-sm text-dim">{article.excerpt}</p>
                    <span className="mt-auto pt-5 inline-flex items-center gap-1.5 text-sm font-bold text-ink group-hover:text-amber-dark transition-colors">
                      Lees meer
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="relative bg-ink text-white overflow-hidden">
          <div className="glow w-[420px] h-[420px] bg-amber/15 -top-32 -right-32" />
          <div className="relative max-w-3xl mx-auto px-6 py-16 md:py-24 text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-amber">Volgende stap</span>
            <h2 className="mt-3 font-display text-2xl md:text-3xl font-extrabold tracking-tight">Liever meteen zuiver water uit je eigen kraan?</h2>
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
