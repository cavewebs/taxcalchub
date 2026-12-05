import type { Locale } from "@/data/locale-routes";

export type HubLocale = Exclude<Locale, "en">;

export interface LocaleSite {
  locale: HubLocale;
  htmlLang: string;
  ogLocale: string;
  countrySlug: string;
  vatSlug: string;
  currency: string;
  sampleMonthly: number;
  paths: {
    home: string;
    salary: string;
    salaryGuide: string;
    vat: string;
    vatGuide: string;
  };
  chrome: {
    home: string;
    brandNote: string;
    nav: Array<{ href: string; label: string }>;
    english: string;
    privacy: string;
    sources: string;
  };
  hub: {
    kicker: string;
    title: string;
    description: string;
    h1: string;
    intro: string;
    cta: string;
    sampleNote: string;
    tools: Array<{ href: string; title: string; note: string; body: string }>;
  };
  salary: {
    title: string;
    description: string;
    lead: string;
    breadcrumbs: Array<{ label: string; href?: string }>;
    grossLabel: string;
    netLabel: string;
    taxLabel: string;
    socialLabel: string;
    healthLabel?: string;
    monthGross: string;
    monthNet: string;
    yearGross: string;
    yearNet: string;
    empty: string;
    copy: string;
    yearPrefix: string;
    exampleTitle: string;
    sourcesTitle: string;
    sourceLabels: string[];
    guideLink: string;
    faqHeading: string;
    faqCount: (n: number) => string;
    caveats: string[];
    faqs: Array<{ question: string; answer: string }>;
    guideTitle: string;
    guideDescription: string;
    guideLead: string;
    guideSections: Array<{ title: string; body: string }>;
    calculatorLink: string;
  };
  vat: {
    title: string;
    description: string;
    lead: string;
    breadcrumbs: Array<{ label: string; href?: string }>;
    standardLabel: string;
    reducedLabel: string;
    currencyLabel: string;
    exampleTitle: string;
    exampleBody: (net: string, rate: string, vat: string, gross: string) => string;
    sourcesTitle: string;
    sourceLabel: string;
    guideLink: string;
    faqHeading: string;
    faqCount: (n: number) => string;
    faqs: Array<{ question: string; answer: string }>;
    guideTitle: string;
    guideDescription: string;
    guideSections: Array<{ title: string; body: string }>;
    calculatorLink: string;
  };
}

export const LOCALE_SITES: Record<
  "fr" | "es-ES" | "es-MX" | "it" | "nl" | "pl" | "ja",
  LocaleSite
> = {
  fr: {
    locale: "fr",
    htmlLang: "fr",
    ogLocale: "fr_FR",
    countrySlug: "france",
    vatSlug: "france",
    currency: "EUR",
    sampleMonthly: 3000,
    paths: {
      home: "/fr",
      salary: "/fr/salaire-brut-net",
      salaryGuide: "/fr/salaire-brut-net/guide",
      vat: "/fr/tva",
      vatGuide: "/fr/tva/guide",
    },
    chrome: {
      home: "Accueil",
      brandNote: "Calculateurs en français",
      nav: [
        { href: "/fr/salaire-brut-net", label: "Salaire net" },
        { href: "/fr/salaire-brut-net/guide", label: "Guide IR" },
        { href: "/fr/tva", label: "TVA" },
        { href: "/fr/tva/guide", label: "Guide TVA" },
      ],
      english: "Site anglais",
      privacy: "Confidentialité",
      sources: "Sources",
    },
    hub: {
      kicker: "France · 2026 · Gratuit",
      title: "Simulateur salaire net et calculateur de TVA",
      description:
        "Calculez le salaire net 2026 après impôt sur le revenu et cotisations, plus la TVA à 20 %. Barème officiel, montants en euros.",
      h1: "Quel net reste-t-il du brut ?",
      intro:
        "Simulateur salaire brut/net pour 2026, plus un calculateur de TVA. Les autres pays du site restent en anglais. La Suisse romande et le Québec viendront plus tard sur /fr-ch et /fr-ca.",
      cta: "Calculer le salaire net",
      sampleNote: "Exemple du moteur · 3 000 € brut par mois, 1 part",
      tools: [
        {
          href: "/fr/salaire-brut-net",
          title: "Salaire brut / net",
          note: "2026",
          body: "Saisissez le brut mensuel. L'impôt, les cotisations URSSAF 2026 (CSG/CRDS, vieillesse, Agirc-Arrco) et le net s'affichent aussi en annuel.",
        },
        {
          href: "/fr/salaire-brut-net/guide",
          title: "Guide de l'impôt sur le revenu",
          note: "Barème",
          body: "Barème 2026, abattement de 10 %, quotient une part, et ce que le modèle URSSAF ne fait pas.",
        },
        {
          href: "/fr/tva",
          title: "Calculateur de TVA",
          note: "20 %",
          body: "Ajoutez ou retirez la TVA d'un prix. Taux réduit 10 %, 5,5 % et 2,1 % au choix.",
        },
        {
          href: "/fr/tva/guide",
          title: "Guide de la TVA",
          note: "CGI",
          body: "Taux normal, taux réduits, et la formule hors taxe / TTC.",
        },
      ],
    },
    salary: {
      title: "Calcul salaire brut net 2026",
      description:
        "Simulateur salaire net 2026 : brut mensuel, impôt sur le revenu, cotisations sociales simplifiées, net en euros.",
      lead: "Indiquez le salaire brut mensuel. Le simulateur applique le barème 2026 (revenus 2025), l'abattement de 10 % et les cotisations salariales URSSAF 2026 (CSG/CRDS, vieillesse, Agirc-Arrco).",
      breadcrumbs: [
        { label: "Accueil", href: "/fr" },
        { label: "Salaire net" },
      ],
      grossLabel: "Salaire brut mensuel",
      netLabel: "Salaire net mensuel",
      taxLabel: "Impôt sur le revenu (annuel / 12)",
      socialLabel: "Cotisations sociales",
      monthGross: "Brut du mois",
      monthNet: "Net du mois",
      yearGross: "Brut annuel",
      yearNet: "Net annuel",
      empty: "Saisissez un brut mensuel pour voir l'impôt, les cotisations et le net.",
      copy: "Copier le lien du résultat",
      yearPrefix: "Sur l'année : ",
      exampleTitle: "Exemple",
      sourcesTitle: "Sources 2026",
      sourceLabels: [
        "Service-Public : calcul de l'impôt (barème 2026)",
        "Service-Public : tranches et taux 2026",
        "URSSAF : plafonds de la Sécurité sociale 2026",
        "Service-Public F2302 : cotisations salariales",
      ],
      guideLink: "Lire le guide du salaire net",
      faqHeading: "Questions fréquentes",
      faqCount: (n) => `${n} réponses`,
      caveats: [
        "Le barème 2026 s'applique aux revenus 2025 déclarés en 2026. L'abattement forfaitaire de 10 % (plancher 509 €, plafond 14 555 €) porte sur le salaire net imposable après cotisations déductibles.",
        "Le quotient familial est une part (célibataire sans enfant).",
        "Cotisations 2026 non-cadre : CSG 9,2 % + CRDS 0,50 % sur 98,25 % du brut (CSG déductible 6,80 %), vieillesse 6,90 % au PASS de 48 060 € plus 0,40 % déplafonné, Agirc-Arrco T1/T2 et CEG, CET au-dessus du PASS. Pas de chômage salarial. Cadre, Alsace-Moselle et mutuelle absents.",
      ],
      faqs: [
        {
          question: "Comment passer du brut au net ?",
          answer:
            "Du brut partent les cotisations salariales URSSAF 2026 (CSG/CRDS, vieillesse, Agirc-Arrco) puis l'impôt sur le salaire net imposable après abattement de 10 %.",
        },
        {
          question: "Le simulateur gère-t-il le quotient familial ?",
          answer:
            "Non. Une seule part. Mariage, pacs et enfants changent le nombre de parts et donc l'impôt.",
        },
        {
          question: "Pourquoi les cotisations sont-elles arrondies ?",
          answer:
            "Le modèle suit CSG/CRDS, vieillesse et Agirc-Arrco non-cadre. Mutuelle, Alsace-Moselle et taux cadre restent hors périmètre, donc un bulletin réel peut encore s'écarter.",
        },
      ],
      guideTitle: "Guide du salaire net 2026",
      guideDescription:
        "Barème de l'impôt 2026, abattement de 10 %, une part, et les limites de la stack de cotisations.",
      guideLead:
        "Ce guide décrit exactement ce que calcule le simulateur, y compris ce qu'il simplifie.",
      guideSections: [
        {
          title: "Du brut au net fiscal",
          body: "Le salaire brut contractuel n'est pas l'assiette de l'impôt. Le modèle applique un abattement de 10 % pour frais professionnels (plancher 509 €, plafond 14 555 €), puis le barème par tranches. Une part seulement.",
        },
        {
          title: "Barème 2026",
          body: "0 % jusqu'à 11 600 €, 11 % jusqu'à 29 579 €, 30 % jusqu'à 84 577 €, 41 % jusqu'à 181 917 €, 45 % au-delà. Ce barème taxe les revenus 2025 déclarés en 2026.",
        },
        {
          title: "Cotisations salariales 2026",
          body: "CSG 9,2 % + CRDS 0,50 % sur 98,25 % du brut, vieillesse 6,90 % au PASS (48 060 €) plus 0,40 % déplafonné, Agirc-Arrco T1/T2 et CEG, CET au-dessus du PASS. Pas de chômage salarial. Cadre, Alsace-Moselle et mutuelle restent hors périmètre.",
        },
      ],
      calculatorLink: "Ouvrir le simulateur salaire net",
    },
    vat: {
      title: "Calculateur de TVA 2026",
      description:
        "Ajoutez ou retirez la TVA française : 20 % au taux normal, 10 %, 5,5 % ou 2,1 % en réduit. Montants en euros.",
      lead: "Le taux de départ est 20 %. Changez-le pour un taux réduit. Formule : TTC = HT × (1 + taux).",
      breadcrumbs: [
        { label: "Accueil", href: "/fr" },
        { label: "TVA" },
      ],
      standardLabel: "Taux normal",
      reducedLabel: "Taux réduits",
      currencyLabel: "Devise",
      exampleTitle: "Exemple",
      exampleBody: (net, rate, vat, gross) =>
        `${net} HT + ${rate} = ${vat} de TVA et ${gross} TTC.`,
      sourcesTitle: "Sources",
      sourceLabel: "impots.gouv.fr : taux de TVA",
      guideLink: "Guide de la TVA",
      faqHeading: "Questions fréquentes",
      faqCount: (n) => `${n} réponses`,
      faqs: [
        {
          question: "Quel est le taux normal de TVA en France ?",
          answer:
            "20 %. Les taux réduits 10 %, 5,5 % et 2,1 % s'appliquent à certaines denrées, livres, transports ou médicaments.",
        },
        {
          question: "Comment passer du HT au TTC ?",
          answer:
            "Multipliez par 1,20 au taux normal. Pour extraire la TVA d'un TTC, divisez par 1,20. Ce n'est pas 20 % du TTC.",
        },
      ],
      guideTitle: "Guide de la TVA 2026",
      guideDescription:
        "Taux normal 20 %, réduits 10 %, 5,5 % et 2,1 % : comment ajouter ou retirer la TVA d'un prix.",
      guideSections: [
        {
          title: "Deux formules",
          body: "TTC = HT × (1 + taux). HT = TTC ÷ (1 + taux). Le calculateur fait exactement cela, en euros.",
        },
        {
          title: "Ce que l'outil n'est pas",
          body: "Pas d'autoliquidation, pas de TVA sur marge, pas de franchise en base. Pour une facture à 20 % ou 5,5 %, l'ajout / retrait suffit.",
        },
      ],
      calculatorLink: "Ouvrir le calculateur de TVA",
    },
  },
  "es-ES": {
    locale: "es-ES",
    htmlLang: "es-ES",
    ogLocale: "es_ES",
    countrySlug: "spain",
    vatSlug: "spain",
    currency: "EUR",
    sampleMonthly: 2500,
    paths: {
      home: "/es",
      salary: "/es/sueldo-neto",
      salaryGuide: "/es/sueldo-neto/guia",
      vat: "/es/iva",
      vatGuide: "/es/iva/guia",
    },
    chrome: {
      home: "Inicio",
      brandNote: "Calculadoras en español (España)",
      nav: [
        { href: "/es/sueldo-neto", label: "Sueldo neto" },
        { href: "/es/sueldo-neto/guia", label: "Guía IRPF" },
        { href: "/es/iva", label: "IVA" },
        { href: "/es/iva/guia", label: "Guía IVA" },
      ],
      english: "Sitio en inglés",
      privacy: "Privacidad",
      sources: "Fuentes",
    },
    hub: {
      kicker: "España · 2026 · Gratis",
      title: "Calculadora de sueldo neto e IVA en España",
      description:
        "Calcule el sueldo neto 2026 tras IRPF y Seguridad Social, y sume o quite IVA. Escala estatal general, en euros.",
      h1: "¿Cuánto queda en nómina?",
      intro:
        "Calculadora de sueldo neto para España en 2026, más IVA al 21 %. México tiene su propia versión en /es-mx porque el ISR no es el IRPF.",
      cta: "Calcular sueldo neto",
      sampleNote: "Ejemplo del motor · 2.500 € brutos al mes",
      tools: [
        {
          href: "/es/sueldo-neto",
          title: "Sueldo neto / nómina",
          note: "2026",
          body: "Bruto mensual, IRPF de la escala general y cotización del 6,5 % hasta la base máxima.",
        },
        {
          href: "/es/sueldo-neto/guia",
          title: "Guía del IRPF",
          note: "AEAT",
          body: "Escala 19/24/30/37/45/47, mínimo personal de 5.550 € y aviso autonómico.",
        },
        {
          href: "/es/iva",
          title: "Calculadora de IVA",
          note: "21 %",
          body: "Sume o quite IVA. Tipos reducidos 10 % y 4 %.",
        },
        {
          href: "/es/iva/guia",
          title: "Guía del IVA",
          note: "LIVA",
          body: "Tipo general, reducido y superreducido.",
        },
      ],
    },
    salary: {
      title: "Calculadora sueldo neto 2026",
      description:
        "Calculadora de nómina 2026 en España: bruto mensual, IRPF, Seguridad Social y sueldo neto en euros.",
      lead: "Escriba el sueldo bruto mensual. El modelo usa la escala general de retención 2026 o la tarifa autonómica que elija, y el 6,5 % de cotización hasta 61.214,40 € al año.",
      breadcrumbs: [
        { label: "Inicio", href: "/es" },
        { label: "Sueldo neto" },
      ],
      grossLabel: "Sueldo bruto mensual",
      netLabel: "Sueldo neto mensual",
      taxLabel: "IRPF (anual / 12)",
      socialLabel: "Seguridad Social",
      monthGross: "Bruto del mes",
      monthNet: "Neto del mes",
      yearGross: "Bruto anual",
      yearNet: "Neto anual",
      empty: "Indique el bruto mensual para ver IRPF, cotización y neto.",
      copy: "Copiar enlace del resultado",
      yearPrefix: "En el año: ",
      exampleTitle: "Ejemplo",
      sourcesTitle: "Fuentes 2026",
      sourceLabels: [
        "AEAT: algoritmo de retenciones del trabajo 2026",
        "AEAT: escala de retención IRPF 2026",
        "Seguridad Social: bases de cotización 2026 (Orden PJC/297/2026)",
        "Seguridad Social: tipos de cotización 2026",
        "Hacienda: tributación autonómica 2026 (Madrid, Cataluña, Andalucía, Valencia)",
      ],
      guideLink: "Guía del sueldo neto",
      faqHeading: "Preguntas frecuentes",
      faqCount: (n) => `${n} respuestas`,
      caveats: [
        "Por defecto se usa la escala general de retención 19/24/30/37/45/47. El selector aplica las tarifas autonómicas 2026 de Madrid, Cataluña, Andalucía y la Comunitat Valenciana sobre la mitad estatal 9,5/12/15/18,5/22,5/24,5.",
        "El mínimo personal estatal es 5.550 €. Madrid, Andalucía y Valencia usan un mínimo autonómico más alto en su cuota. No están el mínimo familiar ni el de descendientes.",
      ],
      faqs: [
        {
          question: "¿Cómo se calcula el sueldo neto en España?",
          answer:
            "Del bruto salen la cotización a la Seguridad Social y la retención de IRPF. Por defecto usa la escala general 19/24/30/37/45/47 y el 6,5 % hasta el tope de bases.",
        },
        {
          question: "¿Vale para todas las comunidades autónomas?",
          answer:
            "El selector cubre Madrid, Cataluña, Andalucía y la Comunitat Valenciana con las tarifas autonómicas 2026 de Hacienda. El resto de comunidades sigue la escala general de retención.",
        },
      ],
      guideTitle: "Guía del sueldo neto 2026",
      guideDescription:
        "IRPF, mínimo personal y cotización a la Seguridad Social en la calculadora de nómina de España.",
      guideLead:
        "La página describe el motor: escala general, mínimo de 5.550 € y cotización del 6,5 %.",
      guideSections: [
        {
          title: "De bruto a neto",
          body: "El bruto mensual se anualiza × 12. Sobre esa cifra corre el 6,5 % de Seguridad Social hasta 61.214,40 € y el IRPF de la escala general tras restar 5.550 €.",
        },
        {
          title: "Escala 2026",
          body: "19 % hasta 12.450 €, 24 % hasta 20.200 €, 30 % hasta 35.200 €, 37 % hasta 60.000 €, 45 % hasta 300.000 €, 47 % a partir de ahí.",
        },
        {
          title: "Lo que falta",
          body: "El selector cubre Madrid, Cataluña, Andalucía y Valencia. Faltan mínimo por descendientes, discapacidad y la reducción por rendimientos del trabajo, así que una nómina real no coincidirá al céntimo.",
        },
      ],
      calculatorLink: "Abrir la calculadora de sueldo neto",
    },
    vat: {
      title: "Calculadora de IVA",
      description:
        "Sume o quite IVA en España: 21 % general, 10 % reducido o 4 % superreducido. Importes en euros.",
      lead: "El tipo de partida es el 21 %. Cámbielo a 10 % o 4 % si corresponde.",
      breadcrumbs: [
        { label: "Inicio", href: "/es" },
        { label: "IVA" },
      ],
      standardLabel: "Tipo general",
      reducedLabel: "Tipos reducidos",
      currencyLabel: "Moneda",
      exampleTitle: "Ejemplo",
      exampleBody: (net, rate, vat, gross) =>
        `${net} sin IVA + ${rate} = ${vat} de IVA y ${gross} con IVA.`,
      sourcesTitle: "Fuentes",
      sourceLabel: "AEAT: tipos impositivos del IVA",
      guideLink: "Guía del IVA",
      faqHeading: "Preguntas frecuentes",
      faqCount: (n) => `${n} respuestas`,
      faqs: [
        {
          question: "¿Cuál es el IVA general en España?",
          answer: "El 21 %. El reducido es el 10 % y el superreducido el 4 %.",
        },
        {
          question: "¿Cómo se quita el IVA de un precio final?",
          answer:
            "Divida entre 1,21 (o 1,10 / 1,04). No reste el 21 % del bruto: sobraría IVA.",
        },
      ],
      guideTitle: "Guía del IVA 2026",
      guideDescription:
        "Tipo general 21 %, reducido 10 % y superreducido 4 %: cómo sumar o quitar IVA.",
      guideSections: [
        {
          title: "Fórmulas",
          body: "Con IVA = sin IVA × (1 + tipo). Sin IVA = con IVA ÷ (1 + tipo).",
        },
        {
          title: "Límites",
          body: "No resuelve recargo de equivalencia ni inversión del sujeto pasivo. Sirve para un precio aislado.",
        },
      ],
      calculatorLink: "Abrir la calculadora de IVA",
    },
  },
  "es-MX": {
    locale: "es-MX",
    htmlLang: "es-MX",
    ogLocale: "es_MX",
    countrySlug: "mexico",
    vatSlug: "mexico",
    currency: "MXN",
    sampleMonthly: 25000,
    paths: {
      home: "/es-mx",
      salary: "/es-mx/sueldo-neto",
      salaryGuide: "/es-mx/sueldo-neto/guia",
      vat: "/es-mx/iva",
      vatGuide: "/es-mx/iva/guia",
    },
    chrome: {
      home: "Inicio",
      brandNote: "Calculadoras en español (México)",
      nav: [
        { href: "/es-mx/sueldo-neto", label: "Sueldo neto" },
        { href: "/es-mx/sueldo-neto/guia", label: "Guía ISR" },
        { href: "/es-mx/iva", label: "IVA" },
        { href: "/es-mx/iva/guia", label: "Guía IVA" },
      ],
      english: "Sitio en inglés",
      privacy: "Privacidad",
      sources: "Fuentes",
    },
    hub: {
      kicker: "México · 2026 · Gratis",
      title: "Calculadora de ISR, sueldo neto e IVA en México",
      description:
        "Calcule el sueldo neto 2026 con la tarifa anual de ISR (Anexo 8) y un IVA del 16 %. Cifras en pesos.",
      h1: "¿Cuánto queda de sueldo neto?",
      intro:
        "Calculadora de sueldo neto e ISR para México. España está en /es: el IRPF no sirve para el ISR. El IMSS usa la cuota obrera 2026 frente a la UMA.",
      cta: "Calcular sueldo neto",
      sampleNote: "Ejemplo del motor · $25,000 brutos al mes",
      tools: [
        {
          href: "/es-mx/sueldo-neto",
          title: "Sueldo neto / ISR",
          note: "2026",
          body: "Bruto mensual. ISR con tarifa anual del Anexo 8, subsidio al empleo e IMSS obrero 2026.",
        },
        {
          href: "/es-mx/sueldo-neto/guia",
          title: "Guía del ISR",
          note: "Anexo 8",
          body: "Tarifa anual, no la tabla mensual por 12. Tope del subsidio e IMSS obrero frente a 25 UMA.",
        },
        {
          href: "/es-mx/iva",
          title: "Calculadora de IVA",
          note: "16 %",
          body: "Sume o quite IVA al 16 %.",
        },
        {
          href: "/es-mx/iva/guia",
          title: "Guía del IVA",
          note: "LIVA",
          body: "Tasa general 16 %. La tasa fronteriza no está en esta herramienta.",
        },
      ],
    },
    salary: {
      title: "Calculadora sueldo neto ISR 2026",
      description:
        "Calcule el sueldo neto en México 2026: ISR con tarifa anual Anexo 8, subsidio al empleo e IMSS obrero 2026, en pesos.",
      lead: "Capture el sueldo bruto mensual. El ISR usa la tarifa anual oficial, no la tabla de retenciones mensuales multiplicada por 12.",
      breadcrumbs: [
        { label: "Inicio", href: "/es-mx" },
        { label: "Sueldo neto" },
      ],
      grossLabel: "Sueldo bruto mensual",
      netLabel: "Sueldo neto mensual",
      taxLabel: "ISR (anual / 12)",
      socialLabel: "IMSS (cuota obrera)",
      monthGross: "Bruto del mes",
      monthNet: "Neto del mes",
      yearGross: "Bruto anual",
      yearNet: "Neto anual",
      empty: "Indique el bruto mensual para ver ISR, IMSS y neto.",
      copy: "Copiar enlace del resultado",
      yearPrefix: "En el año: ",
      exampleTitle: "Ejemplo",
      sourcesTitle: "Fuentes 2026",
      sourceLabels: [
        "SAT Anexo 8 RMF 2026 (tarifas ISR, DOF 28 dic 2025)",
        "INEGI UMA 2026 (diaria $117.31 desde el 1 feb 2026)",
        "DOF 9 ene 2026: UMA diaria $117.31, mensual $3,566.22, anual $42,794.64",
      ],
      guideLink: "Guía del ISR y el sueldo neto",
      faqHeading: "Preguntas frecuentes",
      faqCount: (n) => `${n} respuestas`,
      caveats: [
        "Los tramos de ISR son la tarifa anual del Anexo 8 (arts. 97 y 152 LISR), no la tabla mensual × 12.",
        "El subsidio al empleo se modela como un crédito de unos $6,428 al año si el ingreso no pasa de $137,912 ($11,493 al mes).",
        "El IMSS obrero 2026 es 2.375 % del SBC hasta 25 UMA más 0.40 % del excedente sobre 3 UMA (UMA anual $42,794.64). Infonavit y riesgos de trabajo son patronales y no entran.",
      ],
      faqs: [
        {
          question: "¿Esta calculadora usa la tabla mensual del ISR?",
          answer:
            "No. Usa la tarifa anual del Anexo 8. Multiplicar la tabla mensual por 12 no da la misma cifra que el artículo 152.",
        },
        {
          question: "¿El IMSS está completo?",
          answer:
            "Usa la cuota obrera 2026: 2.375 % del SBC hasta 25 UMA más 0.40 % del excedente sobre 3 UMA. Infonavit y riesgos de trabajo no entran.",
        },
      ],
      guideTitle: "Guía del ISR 2026",
      guideDescription:
        "Tarifa anual Anexo 8, subsidio al empleo e IMSS obrero 2026 en la calculadora de sueldo neto de México.",
      guideLead:
        "El motor anualiza el mes × 12, aplica la tarifa del Anexo 8 y la cuota obrera IMSS 2026 frente a la UMA.",
      guideSections: [
        {
          title: "Tarifa anual, no mensual × 12",
          body: "El primer límite de la tarifa anual 2026 es $10,135.11 al 1.92 %. Usar la tabla de retenciones mensuales por 12 desplaza los cortes y el impuesto.",
        },
        {
          title: "Subsidio al empleo",
          body: "Crédito de unos $6,428 al año si el ingreso anual no rebasa $137,912. Arriba de ese tope, el crédito desaparece.",
        },
        {
          title: "IMSS",
          body: "Cuota obrera: 2.375 % del SBC hasta 25 UMA más 0.40 % sobre el excedente de 3 UMA (UMA anual 2026 $42,794.64). Infonavit queda fuera.",
        },
      ],
      calculatorLink: "Abrir la calculadora de sueldo neto",
    },
    vat: {
      title: "Calculadora de IVA México",
      description:
        "Sume o quite IVA en México a la tasa general del 16 %. Importes en pesos.",
      lead: "La tasa de partida es 16 %. No incluye la tasa fronteriza.",
      breadcrumbs: [
        { label: "Inicio", href: "/es-mx" },
        { label: "IVA" },
      ],
      standardLabel: "Tasa general",
      reducedLabel: "Otras tasas",
      currencyLabel: "Moneda",
      exampleTitle: "Ejemplo",
      exampleBody: (net, rate, vat, gross) =>
        `${net} sin IVA + ${rate} = ${vat} de IVA y ${gross} con IVA.`,
      sourcesTitle: "Fuentes",
      sourceLabel: "SAT: tasas del IVA",
      guideLink: "Guía del IVA",
      faqHeading: "Preguntas frecuentes",
      faqCount: (n) => `${n} respuestas`,
      faqs: [
        {
          question: "¿Cuál es la tasa de IVA en México?",
          answer:
            "16 % en la tasa general. Hay tasa 0 % y exentos; esta herramienta no arma el catálogo de actos gravados.",
        },
        {
          question: "¿Cómo se desglosa el IVA de un precio con impuesto?",
          answer: "Divida entre 1.16. Restar 16 % del total deja un residuo.",
        },
      ],
      guideTitle: "Guía del IVA 2026",
      guideDescription: "Tasa general 16 %: cómo sumar o quitar IVA de un precio en pesos.",
      guideSections: [
        {
          title: "Fórmulas",
          body: "Con IVA = sin IVA × 1.16. Sin IVA = con IVA ÷ 1.16.",
        },
        {
          title: "Lo que no cubre",
          body: "Tasa fronteriza, actos exentos ni tasa 0 % por producto. Sirve para un precio al 16 %.",
        },
      ],
      calculatorLink: "Abrir la calculadora de IVA",
    },
  },
  it: {
    locale: "it",
    htmlLang: "it",
    ogLocale: "it_IT",
    countrySlug: "italy",
    vatSlug: "italy",
    currency: "EUR",
    sampleMonthly: 2500,
    paths: {
      home: "/it",
      salary: "/it/stipendio-netto",
      salaryGuide: "/it/stipendio-netto/guida",
      vat: "/it/iva",
      vatGuide: "/it/iva/guida",
    },
    chrome: {
      home: "Home",
      brandNote: "Calcolatori in italiano",
      nav: [
        { href: "/it/stipendio-netto", label: "Stipendio netto" },
        { href: "/it/stipendio-netto/guida", label: "Guida IRPEF" },
        { href: "/it/iva", label: "IVA" },
        { href: "/it/iva/guida", label: "Guida IVA" },
      ],
      english: "Sito in inglese",
      privacy: "Privacy",
      sources: "Fonti",
    },
    hub: {
      kicker: "Italia · 2026 · Gratis",
      title: "Calcolo stipendio netto e IVA in Italia",
      description:
        "Calcola lo stipendio netto 2026 dopo IRPEF e INPS, più l'IVA al 22 %. Importi in euro.",
      h1: "Quanto resta in busta paga?",
      intro:
        "Calcolo dello stipendio netto per il 2026 e calcolatore IVA. IRPEF 23/33/43, detrazione lavoro dipendente (TUIR art. 13) e contributi INPS.",
      cta: "Calcola lo stipendio netto",
      sampleNote: "Esempio dal motore · 2.500 € lordi al mese",
      tools: [
        {
          href: "/it/stipendio-netto",
          title: "Stipendio netto / busta paga",
          note: "2026",
          body: "Lordo mensile, IRPEF 23/33/43 e contributi INPS.",
        },
        {
          href: "/it/stipendio-netto/guida",
          title: "Guida IRPEF e INPS",
          note: "AdE / INPS",
          body: "Aliquota centrale al 33 % nel 2026, detrazione lavoro dipendente TUIR art. 13, massimale INPS.",
        },
        {
          href: "/it/iva",
          title: "Calcolo IVA",
          note: "22 %",
          body: "Aggiungi o togli IVA. Aliquote 10 %, 5 % e 4 %.",
        },
        {
          href: "/it/iva/guida",
          title: "Guida IVA",
          note: "DPR 633",
          body: "Aliquota ordinaria e ridotte.",
        },
      ],
    },
    salary: {
      title: "Calcolo stipendio netto 2026",
      description:
        "Calcolo netto in busta paga 2026: lordo mensile, IRPEF, INPS e netto in euro.",
      lead: "Inserisci il lordo mensile. IRPEF 23/33/43 dopo INPS e detrazione lavoro dipendente, INPS 9,19 % fino a 56.224 €.",
      breadcrumbs: [
        { label: "Home", href: "/it" },
        { label: "Stipendio netto" },
      ],
      grossLabel: "Retribuzione lorda mensile",
      netLabel: "Netto in busta paga",
      taxLabel: "IRPEF (annuale / 12)",
      socialLabel: "INPS",
      monthGross: "Lordo del mese",
      monthNet: "Netto del mese",
      yearGross: "Lordo annuale",
      yearNet: "Netto annuale",
      empty: "Inserisci il lordo mensile per vedere IRPEF, INPS e netto.",
      copy: "Copia il link del risultato",
      yearPrefix: "Nell'anno: ",
      exampleTitle: "Esempio",
      sourcesTitle: "Fonti 2026",
      sourceLabels: [
        "Agenzia delle Entrate: aliquote IRPEF",
        "INPS Circolare n. 6/2026",
        "TUIR art. 13 / Circolare 4/E 2025 (detrazione lavoro dipendente)",
      ],
      guideLink: "Guida allo stipendio netto",
      faqHeading: "Domande frequenti",
      faqCount: (n) => `${n} risposte`,
      caveats: [
        "La detrazione lavoro dipendente (TUIR art. 13) è applicata: 1.955 € fino a 15.000 €, poi cala fino a 50.000 €. È la no-tax area sul lavoro dipendente.",
        "La legge di bilancio 2026 ha portato l'aliquota centrale dal 35 % al 33 %. Il taglio da 440 € sugli oneri detraibili sopra 200.000 € non entra in un reddito solo da lavoro.",
        "INPS: 9,19 % fino a 56.224 €, 10,19 % fino al massimale di 122.295 €, poi si ferma. Addizionali regionali non ci sono.",
      ],
      faqs: [
        {
          question: "Come si calcola il netto in busta paga?",
          answer:
            "Dal lordo si tolgono INPS (deducibile) e IRPEF 23/33/43 dopo la detrazione lavoro dipendente dell'art. 13 TUIR.",
        },
        {
          question: "Come funziona la detrazione da lavoro?",
          answer:
            "1.955 € fino a 15.000 € di reddito complessivo, poi cala fino a 50.000 €, con un minimo di 690 € sull'anno intero e 65 € extra tra 25.000 e 35.000 €. Sopra 50.000 € è zero.",
        },
      ],
      guideTitle: "Guida allo stipendio netto 2026",
      guideDescription:
        "IRPEF 23/33/43, INPS e i limiti del calcolo dello stipendio netto.",
      guideLead: "Il motore annualizza il mese × 12, deduce l'INPS e applica scaglioni IRPEF e detrazione lavoro dipendente.",
      guideSections: [
        {
          title: "Scaglioni IRPEF 2026",
          body: "23 % fino a 28.000 €, 33 % fino a 50.000 €, 43 % oltre. L'aliquota del 33 % sostituisce il 35 % della legge di bilancio 2026.",
        },
        {
          title: "INPS",
          body: "9,19 % fino a 56.224 €, poi 10,19 % fino a 122.295 €. Sopra il massimale i contributi previdenziali del lavoratore si fermano.",
        },
        {
          title: "Detrazione lavoro dipendente",
          body: "TUIR art. 13: 1.955 € fino a 15.000 €, poi cala fino a 50.000 €. È la no-tax area sul lavoro. Addizionali regionali assenti.",
        },
      ],
      calculatorLink: "Apri il calcolo stipendio netto",
    },
    vat: {
      title: "Calcolo IVA 2026",
      description:
        "Aggiungi o togli l'IVA italiana: 22 % ordinaria, 10 %, 5 % o 4 % ridotta. Importi in euro.",
      lead: "Aliquota di partenza 22 %. Cambiala se il bene o il servizio ha un'aliquota ridotta.",
      breadcrumbs: [
        { label: "Home", href: "/it" },
        { label: "IVA" },
      ],
      standardLabel: "Aliquota ordinaria",
      reducedLabel: "Aliquote ridotte",
      currencyLabel: "Valuta",
      exampleTitle: "Esempio",
      exampleBody: (net, rate, vat, gross) =>
        `${net} imponibile + ${rate} = ${vat} di IVA e ${gross} IVA inclusa.`,
      sourcesTitle: "Fonti",
      sourceLabel: "Agenzia delle Entrate: aliquote IVA",
      guideLink: "Guida IVA",
      faqHeading: "Domande frequenti",
      faqCount: (n) => `${n} risposte`,
      faqs: [
        {
          question: "Qual è l'aliquota IVA ordinaria in Italia?",
          answer: "Il 22 %. Ridotte 10 %, 5 % e 4 % per alcune categorie.",
        },
        {
          question: "Come si scorpora l'IVA?",
          answer: "Dividi per 1,22. Togliere il 22 % dal lordo non è lo scorporo.",
        },
      ],
      guideTitle: "Guida IVA 2026",
      guideDescription: "Aliquota 22 % e ridotte: come aggiungere o scorporare l'IVA.",
      guideSections: [
        {
          title: "Formule",
          body: "Lordo = netto × (1 + aliquota). Netto = lordo ÷ (1 + aliquota).",
        },
        {
          title: "Limiti",
          body: "Niente split payment, niente reverse charge. Serve per un prezzo isolato.",
        },
      ],
      calculatorLink: "Apri il calcolo IVA",
    },
  },
  nl: {
    locale: "nl",
    htmlLang: "nl",
    ogLocale: "nl_NL",
    countrySlug: "netherlands",
    vatSlug: "netherlands",
    currency: "EUR",
    sampleMonthly: 3500,
    paths: {
      home: "/nl",
      salary: "/nl/bruto-netto",
      salaryGuide: "/nl/bruto-netto/gids",
      vat: "/nl/btw",
      vatGuide: "/nl/btw/gids",
    },
    chrome: {
      home: "Home",
      brandNote: "Rekenmachines in het Nederlands",
      nav: [
        { href: "/nl/bruto-netto", label: "Bruto-netto" },
        { href: "/nl/bruto-netto/gids", label: "Gids loonheffing" },
        { href: "/nl/btw", label: "BTW" },
        { href: "/nl/btw/gids", label: "Gids BTW" },
      ],
      english: "Engelse site",
      privacy: "Privacy",
      sources: "Bronnen",
    },
    hub: {
      kicker: "Nederland · 2026 · Gratis",
      title: "Bruto netto berekenen en btw-calculator",
      description:
        "Bereken netto loon 2026 uit Box 1 met algemene heffingskorting en arbeidskorting, plus btw 21 %.",
      h1: "Wat blijft er van je bruto over?",
      intro:
        "Bruto-netto rekenen voor 2026 en een btw-calculator. Box 1 plus de algemene heffingskorting en arbeidskorting 2026 (onder AOW-leeftijd).",
      cta: "Bruto netto berekenen",
      sampleNote: "Voorbeeld uit de rekenkern · € 3.500 bruto per maand",
      tools: [
        {
          href: "/nl/bruto-netto",
          title: "Bruto-netto",
          note: "2026",
          body: "Maandbruto. Box 1-schijven 35,75 % / 37,56 % / 49,50 %. Geen aparte premielijn: die zit in schijf 1.",
        },
        {
          href: "/nl/bruto-netto/gids",
          title: "Gids loonheffing",
          note: "Box 1",
          body: "Tarieven, volksverzekeringen in schijf 1, algemene heffingskorting en arbeidskorting 2026.",
        },
        {
          href: "/nl/btw",
          title: "BTW berekenen",
          note: "21 %",
          body: "BTW erbij of eruit. Verlaagd tarief 9 %.",
        },
        {
          href: "/nl/btw/gids",
          title: "Gids BTW",
          note: "Wet OB",
          body: "Standaard 21 %, verlaagd 9 %.",
        },
      ],
    },
    salary: {
      title: "Bruto netto berekenen 2026",
      description:
        "Bruto-netto rekenen 2026 in Nederland: maandbruto, Box 1-loonheffing, netto in euro.",
      lead: "Vul het maandbruto in. Box 1 combineert inkomstenbelasting en premies volksverzekeringen. Algemene heffingskorting en arbeidskorting 2026 gaan eraf.",
      breadcrumbs: [
        { label: "Home", href: "/nl" },
        { label: "Bruto-netto" },
      ],
      grossLabel: "Brutosalaris per maand",
      netLabel: "Nettosalaris per maand",
      taxLabel: "Loonheffing Box 1 (jaar / 12)",
      socialLabel: "Premies (in Box 1)",
      monthGross: "Bruto van de maand",
      monthNet: "Netto van de maand",
      yearGross: "Bruto per jaar",
      yearNet: "Netto per jaar",
      empty: "Vul een maandbruto in om loonheffing en netto te zien.",
      copy: "Kopieer resultaatlink",
      yearPrefix: "Per jaar: ",
      exampleTitle: "Voorbeeld",
      sourcesTitle: "Bronnen 2026",
      sourceLabels: [
        "Belastingdienst: Box 1-tarieven 2026",
        "Belastingdienst: heffingskortingen 2026",
        "Belastingdienst: tabel arbeidskorting 2026",
      ],
      guideLink: "Gids bruto-netto",
      faqHeading: "Veelgestelde vragen",
      faqCount: (n) => `${n} antwoorden`,
      caveats: [
        "Algemene heffingskorting 2026: € 3.115, tot € 29.736 volledig, daarna afbouw 6,398 % tot € 78.426. Arbeidskorting volgens de tabel 2026, tot € 0 bij € 132.920. Onder AOW-leeftijd, niet uitbetaalbaar.",
        "De eerste schijf bevat de premie volksverzekeringen (27,65 %). Daarom is er geen aparte sociale-premielijn. De inkomensafhankelijke combinatiekorting ontbreekt.",
      ],
      faqs: [
        {
          question: "Hoe reken ik bruto om naar netto?",
          answer:
            "Box 1 heft 35,75 % tot € 38.883, 37,56 % tot € 78.426 en 49,50 % daarboven. Daarna gaan de algemene heffingskorting en de arbeidskorting 2026 van de Box 1-heffing af.",
        },
        {
          question: "Welke heffingskortingen zitten erin?",
          answer:
            "Algemene heffingskorting (max. € 3.115) en arbeidskorting volgens de tabel 2026, beide onder AOW-leeftijd en niet uitbetaalbaar. De inkomensafhankelijke combinatiekorting ontbreekt.",
        },
      ],
      guideTitle: "Gids bruto-netto 2026",
      guideDescription:
        "Box 1-tarieven, volksverzekeringen in schijf 1, algemene heffingskorting en arbeidskorting 2026.",
      guideLead:
        "De rekenkern annualiseert de maand × 12, past de Box 1-schijven toe en trekt de heffingskortingen 2026 af.",
      guideSections: [
        {
          title: "Schijven 2026",
          body: "35,75 % tot € 38.883 (inclusief premies VV), 37,56 % tot € 78.426, 49,50 % daarboven.",
        },
        {
          title: "Geen aparte premielijn",
          body: "De 27,65 % volksverzekeringen zitten in schijf 1. Daarom toont de calculator geen aparte sociale premie.",
        },
        {
          title: "Kortingen",
          body: "Algemene heffingskorting tot € 3.115, afbouw vanaf € 29.736. Arbeidskorting tot ongeveer € 5.685, daarna afbouw tot € 132.920. Alleen onder AOW-leeftijd.",
        },
      ],
      calculatorLink: "Open bruto-netto berekenen",
    },
    vat: {
      title: "BTW berekenen 2026",
      description:
        "BTW erbij of eruit: 21 % standaard of 9 % verlaagd. Bedragen in euro.",
      lead: "Standaardtarief 21 %. Zet 9 % voor het verlaagde tarief.",
      breadcrumbs: [
        { label: "Home", href: "/nl" },
        { label: "BTW" },
      ],
      standardLabel: "Standaardtarief",
      reducedLabel: "Verlaagd tarief",
      currencyLabel: "Valuta",
      exampleTitle: "Voorbeeld",
      exampleBody: (net, rate, vat, gross) =>
        `${net} exclusief + ${rate} = ${vat} btw en ${gross} inclusief.`,
      sourcesTitle: "Bronnen",
      sourceLabel: "Belastingdienst: btw-tarieven",
      guideLink: "Gids BTW",
      faqHeading: "Veelgestelde vragen",
      faqCount: (n) => `${n} antwoorden`,
      faqs: [
        {
          question: "Wat is het btw-tarief in Nederland?",
          answer: "21 % standaard, 9 % verlaagd voor onder meer voeding en boeken.",
        },
        {
          question: "Hoe haal ik btw uit een prijs inclusief?",
          answer: "Deel door 1,21 (of 1,09). 21 % van het bruto aftrekken is te veel.",
        },
      ],
      guideTitle: "Gids BTW 2026",
      guideDescription: "21 % en 9 %: btw optellen of eruit rekenen.",
      guideSections: [
        {
          title: "Formules",
          body: "Inclusief = exclusief × (1 + tarief). Exclusief = inclusief ÷ (1 + tarief).",
        },
        {
          title: "Grenzen",
          body: "Geen KOR, geen verleggingsregeling. Voor een prijs op 21 % of 9 % is dit genoeg.",
        },
      ],
      calculatorLink: "Open btw berekenen",
    },
  },
  pl: {
    locale: "pl",
    htmlLang: "pl",
    ogLocale: "pl_PL",
    countrySlug: "poland",
    vatSlug: "poland",
    currency: "PLN",
    sampleMonthly: 8000,
    paths: {
      home: "/pl",
      salary: "/pl/brutto-netto",
      salaryGuide: "/pl/brutto-netto/przewodnik",
      vat: "/pl/vat",
      vatGuide: "/pl/vat/przewodnik",
    },
    chrome: {
      home: "Start",
      brandNote: "Kalkulatory po polsku",
      nav: [
        { href: "/pl/brutto-netto", label: "Brutto-netto" },
        { href: "/pl/brutto-netto/przewodnik", label: "Przewodnik PIT" },
        { href: "/pl/vat", label: "VAT" },
        { href: "/pl/vat/przewodnik", label: "Przewodnik VAT" },
      ],
      english: "Wersja angielska",
      privacy: "Prywatność",
      sources: "Źródła",
    },
    hub: {
      kicker: "Polska · 2026 · Za darmo",
      title: "Kalkulator wynagrodzeń brutto netto i VAT",
      description:
        "Policz netto 2026 po PIT, ZUS i NFZ oraz VAT 23 %. Kwoty w złotych.",
      h1: "Ile zostaje na rękę?",
      intro:
        "Kalkulator brutto-netto na 2026 i VAT. Kwota wolna działa jako ulga 3600 zł. Składka zdrowotna 9 % nie obniża PIT.",
      cta: "Policz wynagrodzenie netto",
      sampleNote: "Przykład z silnika · 8000 zł brutto miesięcznie",
      tools: [
        {
          href: "/pl/brutto-netto",
          title: "Wynagrodzenie brutto-netto",
          note: "2026",
          body: "Brutto miesięczne. PIT 12/32, ZUS 13,71 %, NFZ 9 %.",
        },
        {
          href: "/pl/brutto-netto/przewodnik",
          title: "Przewodnik PIT i ZUS",
          note: "PIT / ZUS",
          body: "Ulga 3600 zł, KUP 3000 zł, limit 30-krotności, zdrowotna bez odliczenia.",
        },
        {
          href: "/pl/vat",
          title: "Kalkulator VAT",
          note: "23 %",
          body: "Dodaj lub odejmij VAT. Stawki 8 % i 5 %.",
        },
        {
          href: "/pl/vat/przewodnik",
          title: "Przewodnik VAT",
          note: "VAT",
          body: "Stawka podstawowa i obniżone.",
        },
      ],
    },
    salary: {
      title: "Kalkulator brutto netto 2026",
      description:
        "Kalkulator wynagrodzeń brutto netto 2026: PIT, ZUS, składka zdrowotna NFZ, netto w złotych.",
      lead: "Podaj brutto miesięczne. Silnik liczy PIT 12/32 z ulgą 3600 zł, ZUS 13,71 % do limitu i NFZ 9 %.",
      breadcrumbs: [
        { label: "Start", href: "/pl" },
        { label: "Brutto-netto" },
      ],
      grossLabel: "Wynagrodzenie brutto miesięcznie",
      netLabel: "Netto miesięcznie",
      taxLabel: "PIT (roczny / 12)",
      socialLabel: "ZUS",
      healthLabel: "NFZ (9 %)",
      monthGross: "Brutto miesiąca",
      monthNet: "Netto miesiąca",
      yearGross: "Brutto roczne",
      yearNet: "Netto roczne",
      empty: "Podaj brutto miesięczne, żeby zobaczyć PIT, ZUS, NFZ i netto.",
      copy: "Kopiuj link wyniku",
      yearPrefix: "W roku: ",
      exampleTitle: "Przykład",
      sourcesTitle: "Źródła 2026",
      sourceLabels: [
        "Podatki.gov.pl: stawki i limity PIT",
        "Monitor Polski 2025 poz. 1206 (limit ZUS 2026)",
      ],
      guideLink: "Przewodnik brutto-netto",
      faqHeading: "Najczęstsze pytania",
      faqCount: (n) => `${n} odpowiedzi`,
      caveats: [
        "Kwota wolna 30 000 zł działa tu jako ulga 3600 zł, tak jak przy dochodzie powyżej pierwszego progu.",
        "Pracowniczy ZUS 13,71 % pomniejsza podstawę PIT. KUP 3000 zł jest w modelu jako kwota wolna od podstawy.",
        "Składka zdrowotna 9 % od (brutto − ZUS) nie obniża podatku. Limit 30-krotności (282 600 zł) zamyka emerytalną i rentową; zdrowotna limitu nie ma.",
      ],
      faqs: [
        {
          question: "Jak liczy się netto z brutto?",
          answer:
            "Od brutto ZUS 13,71 %, potem PIT 12 % lub 32 % po KUP i uldze 3600 zł, oraz NFZ 9 % od brutto minus ZUS.",
        },
        {
          question: "Czy zdrowotna schodzi z PIT?",
          answer:
            "Nie. Od 2022 r. składki zdrowotnej nie odlicza się od podatku. W tym kalkulatorze też nie.",
        },
      ],
      guideTitle: "Przewodnik brutto-netto 2026",
      guideDescription:
        "PIT 12/32, ulga 3600 zł, ZUS, NFZ i limit 30-krotności w kalkulatorze wynagrodzeń.",
      guideLead: "Silnik mnoży miesiąc × 12 i stosuje stawki z podatki.gov.pl i limitu ZUS.",
      guideSections: [
        {
          title: "PIT",
          body: "12 % do 120 000 zł podstawy, 32 % do 1 000 000 zł, potem 36 % z daniną solidarnościową. Ulga 3600 zł zastępuje kwotę wolną przy wyższych dochodach.",
        },
        {
          title: "ZUS i NFZ",
          body: "ZUS pracownika 13,71 % do 282 600 zł. NFZ 9 % od (brutto − ZUS), bez limitu i bez odliczenia od PIT.",
        },
        {
          title: "KUP",
          body: "Standardowe koszty uzyskania przychodu 3000 zł rocznie są w modelu jako kwota wolna od podstawy.",
        },
      ],
      calculatorLink: "Otwórz kalkulator brutto-netto",
    },
    vat: {
      title: "Kalkulator VAT 2026",
      description:
        "Dodaj lub odejmij VAT: 23 % stawka podstawowa, 8 % lub 5 % obniżona. Kwoty w złotych.",
      lead: "Domyślnie 23 %. Zmień na 8 % albo 5 %, jeśli towar ma stawkę obniżoną.",
      breadcrumbs: [
        { label: "Start", href: "/pl" },
        { label: "VAT" },
      ],
      standardLabel: "Stawka podstawowa",
      reducedLabel: "Stawki obniżone",
      currencyLabel: "Waluta",
      exampleTitle: "Przykład",
      exampleBody: (net, rate, vat, gross) =>
        `${net} netto + ${rate} = ${vat} VAT i ${gross} brutto.`,
      sourcesTitle: "Źródła",
      sourceLabel: "gov.pl: stawki VAT",
      guideLink: "Przewodnik VAT",
      faqHeading: "Najczęstsze pytania",
      faqCount: (n) => `${n} odpowiedzi`,
      faqs: [
        {
          question: "Jaka jest stawka VAT w Polsce?",
          answer: "23 % podstawowa, 8 % i 5 % obniżone.",
        },
        {
          question: "Jak wyliczyć netto z brutto?",
          answer: "Podziel przez 1,23. Odjęcie 23 % od brutto zostawia resztę VAT.",
        },
      ],
      guideTitle: "Przewodnik VAT 2026",
      guideDescription: "23 %, 8 % i 5 %: jak dodać lub odjąć VAT od ceny.",
      guideSections: [
        {
          title: "Wzory",
          body: "Brutto = netto × (1 + stawka). Netto = brutto ÷ (1 + stawka).",
        },
        {
          title: "Granice",
          body: "Bez OSS, bez odwrotnego obciążenia. Do jednej ceny ze stawką 23 %, 8 % albo 5 % wystarczy.",
        },
      ],
      calculatorLink: "Otwórz kalkulator VAT",
    },
  },
  ja: {
    locale: "ja",
    htmlLang: "ja",
    ogLocale: "ja_JP",
    countrySlug: "japan",
    vatSlug: "japan",
    currency: "JPY",
    sampleMonthly: 400000,
    paths: {
      home: "/ja",
      salary: "/ja/tedori",
      salaryGuide: "/ja/tedori/annai",
      vat: "/ja/shohizei",
      vatGuide: "/ja/shohizei/annai",
    },
    chrome: {
      home: "ホーム",
      brandNote: "日本語の計算ツール",
      nav: [
        { href: "/ja/tedori", label: "手取り計算" },
        { href: "/ja/tedori/annai", label: "所得税の案内" },
        { href: "/ja/shohizei", label: "消費税" },
        { href: "/ja/shohizei/annai", label: "消費税の案内" },
      ],
      english: "英語サイト",
      privacy: "プライバシー",
      sources: "出典",
    },
    hub: {
      kicker: "日本 · 2026 · 無料",
      title: "手取り計算と消費税シミュレーター",
      description:
        "2026年の給与手取り（所得税・社会保険・住民税）と消費税10%。住民税は初期オンです。",
      h1: "額面から手取りはいくら？",
      intro:
        "月額の額面から所得税、社会保険料、住民税を引いた手取りと、消費税の加算・抜取。給与所得控除と基礎控除は令和8年分の階段です。",
      cta: "手取りを計算する",
      sampleNote: "エンジンの例 · 月額 400,000円",
      tools: [
        {
          href: "/ja/tedori",
          title: "給料の手取りシミュレーター",
          note: "2026",
          body: "月額の額面を入力。所得税、復興特別所得税2.1%、社会保険の概算、年額も表示します。",
        },
        {
          href: "/ja/tedori/annai",
          title: "所得税・社会保険の案内",
          note: "国税庁",
          body: "令和8年分の基礎控除と給与所得控除、復興税、住民税（前年所得の代理）。",
        },
        {
          href: "/ja/shohizei",
          title: "消費税計算",
          note: "10%",
          body: "税込・税抜の計算。軽減税率8%。",
        },
        {
          href: "/ja/shohizei/annai",
          title: "消費税の案内",
          note: "消費税法",
          body: "標準10%と軽減8%。",
        },
      ],
    },
    salary: {
      title: "手取り計算 2026",
      description:
        "給料の手取りシミュレーター2026。月額の額面から所得税・復興税・社会保険・住民税を引いた手取りを円で表示します。住民税は初期オンです。",
      lead: "月額の額面を入れてください。年額は×12です。給与所得控除と基礎控除は令和8年分の階段、住民税は初期オンです。",
      breadcrumbs: [
        { label: "ホーム", href: "/ja" },
        { label: "手取り計算" },
      ],
      grossLabel: "額面（月額）",
      netLabel: "手取り（月額）",
      taxLabel: "所得税＋復興税（年額÷12）",
      socialLabel: "社会保険料（概算）",
      monthGross: "月額の額面",
      monthNet: "月額の手取り",
      yearGross: "年収（額面）",
      yearNet: "年収（手取り）",
      empty: "月額の額面を入れると、税・社会保険・手取りが出ます。",
      copy: "結果リンクをコピー",
      yearPrefix: "年額: ",
      exampleTitle: "計算例",
      sourcesTitle: "出典 2026",
      sourceLabels: [
        "国税庁 No.2260 所得税の税率",
        "国税庁 No.1199 基礎控除（令和8年分）",
        "国税庁 No.1410 給与所得控除",
        "国税庁 復興特別所得税 2.1%",
      ],
      guideLink: "所得税の案内を読む",
      faqHeading: "よくある質問",
      faqCount: (n) => `${n}件`,
      caveats: [
        "基礎控除は総所得489万円以下で104万円。所得が上がると67万 / 62万 / 48万 / 32万 / 16万円、それ以上は0円です。",
        "給与所得控除は国税庁 No.1410 の階段です。220万円以下74万円、その後30%+8万 / 20%+44万 / 10%+110万、850万円超は195万円が上限です。",
        "社会保険は東京の被保険者負担の目安（約14.69%）で、厚生年金は年収780万円、健保は1668万円で頭打ちになります。",
        "復興特別所得税2.1%は国税に上乗せしています。住民税は初期オン：所得割10%（住民税基礎控除43万円のあと）と均等割・森林環境税5,000円。前年所得課税なので、ここでは今年の給与を代理に使います。",
      ],
      faqs: [
        {
          question: "手取りはどう出していますか？",
          answer:
            "月額×12を年収とし、社会保険を引いたあと給与所得控除（No.1410）と基礎控除（令和8年分）を階段で引き、税率5〜45%と復興税2.1%を掛けます。住民税は初期オンです。",
        },
        {
          question: "住民税はどう計算していますか。",
          answer:
            "所得割10%（住民税基礎控除43万円のあと、千円未満切り捨て）と均等割・森林環境税5,000円です。人的控除差5万円の調整控除5%を引きます。本来は前年所得なので、今年の給与を代理にしています。",
        },
      ],
      guideTitle: "手取り計算の案内 2026",
      guideDescription:
        "所得税の税率、令和8年分の基礎控除と給与所得控除、復興税、住民税。",
      guideLead: "シミュレーターが使う仮定と、使わない項目をそのまま書きます。",
      guideSections: [
        {
          title: "税率",
          body: "195万円まで5%、330万円まで10%、695万円まで20%、900万円まで23%、1800万円まで33%、4000万円まで40%、それ以上45%。その国税に復興特別所得税2.1%を乗せます。",
        },
        {
          title: "控除",
          body: "給与所得控除は国税庁 No.1410 の階段。基礎控除は総所得489万円以下で104万円、その後段階的に下がります。",
        },
        {
          title: "住民税",
          body: "初期オン。所得割10%（住民税基礎控除43万円のあと）と均等割・森林環境税5,000円。前年所得課税なので、今年の給与を代理に使います。",
        },
      ],
      calculatorLink: "手取り計算を開く",
    },
    vat: {
      title: "消費税計算 2026",
      description:
        "消費税を足す・取る。標準10%、軽減8%。金額は円。",
      lead: "初期値は10%。食品などの軽減8%に切り替えられます。",
      breadcrumbs: [
        { label: "ホーム", href: "/ja" },
        { label: "消費税" },
      ],
      standardLabel: "標準税率",
      reducedLabel: "軽減税率",
      currencyLabel: "通貨",
      exampleTitle: "例",
      exampleBody: (net, rate, vat, gross) =>
        `税抜 ${net} + ${rate} = 税 ${vat}、税込 ${gross}。`,
      sourcesTitle: "出典",
      sourceLabel: "国税庁: 消費税",
      guideLink: "消費税の案内",
      faqHeading: "よくある質問",
      faqCount: (n) => `${n}件`,
      faqs: [
        {
          question: "消費税率は何%ですか。",
          answer: "標準10%、軽減8%（飲食料品など）です。",
        },
        {
          question: "税込から税抜はどう出しますか。",
          answer: "1.10（または1.08）で割ります。税込の10%を引く方法ではありません。",
        },
      ],
      guideTitle: "消費税の案内 2026",
      guideDescription: "標準10%と軽減8%。税込・税抜の計算。",
      guideSections: [
        {
          title: "計算式",
          body: "税込 = 税抜 × (1 + 税率)。税抜 = 税込 ÷ (1 + 税率)。",
        },
        {
          title: "範囲外",
          body: "インボイスの区分、輸出免税、経過措置は扱いません。10%か8%の値段の足し引き用です。",
        },
      ],
      calculatorLink: "消費税計算を開く",
    },
  },
};

export const NEW_LOCALE_SITES = Object.values(LOCALE_SITES);
