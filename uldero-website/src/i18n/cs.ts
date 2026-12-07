import type { Dictionary } from './types';

/*
  Czech copy — the primary language of the site.

  Editorial rules (see README): no invented customers, testimonials, numbers,
  awards, team, history or legal details. Services are described as concepts
  being validated. When in doubt, say less and say it truthfully.
*/
export const cs: Dictionary = {
  locale: 'cs',
  htmlLang: 'cs',
  meta: {
    title: 'ULDERO — Technologická společnost ve vývoji',
    description:
      'ULDERO je technologická společnost ve vývoji. Software a digitální systémy postavené na důkazech, kvalitě a odpovědnosti člověka. Největší rozhodnutí se dělají na tichých místech.',
  },
  nav: {
    home: 'ULDERO — úvod',
    services: 'Služby',
    approach: 'Přístup',
    principles: 'Zásady',
    status: 'Stav',
    contact: 'Kontakt',
    menu: 'Menu',
    close: 'Zavřít',
    cta: 'Napište nám',
    skip: 'Přeskočit na obsah',
    language: 'Jazyk',
    primary: 'Hlavní navigace',
  },
  preloader: { label: 'Načítání' },
  hero: {
    status: 'Ve vývoji · Web v0.1',
    title: 'Technologická společnost ve vývoji.',
    lead: 'Software a digitální systémy postavené na důkazech, kvalitě a odpovědnosti člověka.',
    scroll: 'Pokračujte dolů',
    mottoLabel: 'Motto ULDERO',
    motto: ['Největší rozhodnutí', 'se dělají na', 'tichých místech.'],
  },
  intro: {
    index: '01',
    label: 'Co je ULDERO',
    title: 'Co je ULDERO',
    statement: 'Ne další agentura. Základ *dlouhodobé* technologické společnosti.',
    body: [
      'ULDERO vzniká s jedním záměrem: dělat technologie, které obstojí — v provozu, v čase i před lidmi, kteří na ně spoléhají.',
      'Začínáme službami, protože nás naučí, co lidé a firmy skutečně potřebují. Dlouhodobě chceme vyvíjet vlastní software, produkty a systémy.',
      'AI je pro nás nástroj, který znásobuje práci. Není to naše identita a nikdy nenahradí odpovědnost člověka.',
    ],
    facts: [
      { label: 'Fáze', value: 'Prototyp' },
      { label: 'Forma', value: 'Nekomerční projekt' },
      { label: 'Služby', value: '4 koncepty' },
      { label: 'Zaměření', value: 'Software a digitální systémy' },
    ],
  },
  services: {
    index: '02',
    label: 'Služby',
    title: 'Čtyři směry, kterými *začínáme.*',
    note: 'Jde o koncepty ve fázi ověřování. Než některý z nich nabídneme naostro, chceme mít důkaz, že funguje.',
    statusTag: 'Koncept',
    figureLabel: 'Obr.',
    items: [
      {
        id: 'build',
        name: 'Build',
        tagline: 'Nové weby, aplikace a interní nástroje.',
        text: 'Od zadání k funkčnímu systému. Nejdřív porozumět problému, potom navrhnout nejjednodušší řešení, které ho opravdu vyřeší — a postavit ho tak, aby šlo dál rozvíjet.',
        points: ['Analýza a návrh', 'Vývoj webů a aplikací', 'Dokumentace a předání'],
        figure: { caption: 'Skladba systému', labels: ['Rozhraní', 'Logika', 'Data', 'Infrastruktura'] },
      },
      {
        id: 'fix',
        name: 'Fix',
        tagline: 'Oprava a zlepšení toho, co už máte.',
        text: 'Pomalý web, chyby, zastaralý kód, nefunkční formulář. Nejdřív změřit a najít příčinu, ne jen příznak. Pak opravit — a ověřit, že je to skutečně lepší.',
        points: ['Diagnostika a měření', 'Opravy a refaktoring', 'Ověření výsledku'],
        figure: { caption: 'Příčina, ne příznak', labels: ['Porucha', 'Nová cesta', 'Před', 'Po'] },
      },
      {
        id: 'secure',
        name: 'Secure',
        tagline: 'Základní bezpečnostní hygiena.',
        text: 'Aktualizace, zálohy, přístupy, HTTPS, hesla. Srozumitelný přehled rizik a jasná doporučení. Kde je potřeba hlubší audit nebo certifikace, řekneme to otevřeně a doporučíme specialistu.',
        points: ['Přehled rizik', 'Zálohy a obnova', 'Správa přístupů'],
        figure: { caption: 'Vrstvy ochrany', labels: ['Aktualizace', 'Zálohy', 'Přístupy', 'Data'] },
      },
      {
        id: 'care',
        name: 'Care',
        tagline: 'Dlouhodobá péče a provoz.',
        text: 'Systémy nestárnou jen kódem, ale i tím, že se o ně nikdo nestará. Pravidelné kontroly, aktualizace, dohled nad dostupností a drobná vylepšení — se čitelným přehledem, co se stalo.',
        points: ['Pravidelné aktualizace', 'Dohled nad dostupností', 'Čitelný přehled'],
        figure: { caption: 'Pravidelný rytmus', labels: ['Kontrola', 'Aktualizace', 'Přehled', 'Bez péče'] },
      },
    ],
  },
  marquee: ['Důkazy', 'Kvalita', 'Výsledky', 'Transparentnost', 'Bezpečnost', 'Odpovědnost'],
  process: {
    index: '03',
    label: 'Přístup',
    title: 'Ticho před prací. *Důkaz* před rozhodnutím.',
    lead: 'Každá zakázka projde stejnou cestou. Ne proto, že je to pravidlo, ale proto, že dobré rozhodnutí potřebuje klid a fakta.',
    steps: [
      {
        title: 'Naslouchat',
        text: 'Porozumět problému, lidem a kontextu dřív, než navrhneme jakékoli řešení.',
      },
      {
        title: 'Změřit',
        text: 'Zjistit, jak věci opravdu jsou — ne jak se zdají. Data, testy, pozorování.',
      },
      {
        title: 'Rozhodnout',
        text: 'Písemný návrh: rozsah, rizika, náklady. Co dodáme — a co ne.',
      },
      {
        title: 'Postavit',
        text: 'Průběžně a viditelně, s kontrolou kvality. AI zrychluje, člověk odpovídá.',
      },
      {
        title: 'Ověřit a předat',
        text: 'Změřit výsledek proti cíli. Dokumentace, přístupy i vlastnictví zůstávají vám.',
      },
    ],
  },
  principles: {
    index: '04',
    label: 'Zásady',
    title: 'Na čem *stavíme.*',
    lead: 'Sedm zásad, podle kterých se rozhodujeme. Platí i ve chvílích, kdy by bylo snazší je obejít.',
    items: [
      {
        title: 'Důkazy před názory',
        text: 'Rozhodujeme podle dat, testů a pozorování. Názor je hypotéza, dokud se neověří.',
      },
      {
        title: 'Kvalita před rychlostí',
        text: 'Rychlost má smysl, jen když nejde na úkor výsledku. Nespěcháme kvůli spěchu.',
      },
      {
        title: 'Výsledky, ne výstupy',
        text: 'Neměříme se počtem stránek ani řádků kódu, ale tím, co se pro zákazníka skutečně zlepšilo.',
      },
      {
        title: 'Transparentnost',
        text: 'Říkáme, co víme, co nevíme a co neumíme. I na tomto webu.',
      },
      {
        title: 'Technická odpovědnost',
        text: 'Bezpečnost, soukromí a udržitelný kód nejsou příplatek. Jsou součástí práce.',
      },
      {
        title: 'Udržitelný růst',
        text: 'Rosteme tempem, které uneseme — bez slibů, které nedokážeme splnit.',
      },
      {
        title: 'Odpovědnost člověka',
        text: 'AI znásobuje produkci, ale není naší identitou. Za každý výstup odpovídá konkrétní člověk.',
      },
    ],
  },
  status: {
    index: '05',
    label: 'Stav',
    title: 'Kde ULDERO *právě* je.',
    lead: 'Důvěra začíná pravdou. Proto tu nenajdete vymyšlené reference, čísla ani ocenění.',
    figures: [
      { value: 4, caption: 'koncepty služeb ve fázi ověřování' },
      { value: 0, caption: 'zákazníků — zatím' },
      { value: 0, caption: 'vymyšlených referencí na tomto webu' },
    ],
    rows: [
      { label: 'Fáze', value: 'Nekomerční prototyp' },
      { label: 'Právní forma', value: 'ULDERO zatím nepůsobí jako registrovaná obchodní společnost.' },
      { label: 'Případové studie', value: 'Zveřejníme je, až budou skutečné.' },
      { label: 'Právě teď', value: 'Stavíme základy: identitu, tento web a způsob práce.' },
    ],
    updated: 'Aktualizováno',
  },
  contact: {
    index: '06',
    label: 'Kontakt',
    title: 'Stojíte před *velkým* rozhodnutím?',
    lead: 'Napište nám, co řešíte. Odpovíme upřímně — i kdyby to znamenalo, že nejsme ti správní.',
    directLabel: 'Nebo přímo',
    form: {
      name: 'Jméno',
      email: 'E-mail',
      topic: 'Téma',
      topicOther: 'Něco jiného',
      message: 'Zpráva',
      messagePlaceholder: 'Co řešíte a čeho chcete dosáhnout?',
      privacy: 'Vaše údaje použijeme pouze k odpovědi na tuto zprávu.',
      submit: 'Odeslat zprávu',
      sending: 'Odesílám…',
      success: 'Děkujeme. Zpráva dorazila a ozveme se.',
      successMail: 'Otevřeli jsme váš e-mailový program s připravenou zprávou. Stačí ji odeslat.',
      error: 'Zprávu se nepodařilo odeslat. Zkuste to prosím znovu za chvíli.',
      notConfigured:
        'Odesílání formuláře zatím není zapojené. Web je prototyp a kontaktní kanál teprve připravujeme.',
      required: 'Toto pole je povinné.',
      invalidEmail: 'Zadejte platnou e-mailovou adresu.',
      tooShort: 'Napište prosím alespoň pár vět.',
    },
    note: 'ULDERO je nekomerční prototyp. Odpověď na zprávu není obchodní nabídka.',
  },
  footer: {
    statusTitle: 'Stav',
    statusText: 'Nekomerční prototyp. ULDERO zatím nepůsobí jako registrovaná obchodní společnost.',
    privacyNoTracking: 'Tento web nepoužívá cookies ani sledovací nástroje.',
    privacyAnalytics: 'Tento web používá anonymní měření návštěvnosti bez cookies.',
    navTitle: 'Navigace',
    languageTitle: 'Jazyk',
    top: 'Nahoru',
    version: 'Web v0.1',
  },
  notFound: {
    title: 'Tady je ticho.',
    text: 'Stránka, kterou hledáte, neexistuje — nebo zatím ne.',
    back: 'Zpět na úvod',
  },
};
