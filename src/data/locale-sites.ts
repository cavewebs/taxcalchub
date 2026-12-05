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
          body: "Saisissez le brut mensuel. L'impôt, les cotisations simplifiées et le net s'affichent aussi en annuel.",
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
      lead: "Indiquez le salaire brut mensuel. Le simulateur applique le barème 2026 (revenus 2025), l'abattement de 10 % et une stack de cotisations simplifiée.",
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
      ],
      guideLink: "Lire le guide du salaire net",
      faqHeading: "Questions fréquentes",
      faqCount: (n) => `${n} réponses`,
      caveats: [
        "Le barème 2026 s'applique aux revenus 2025 déclarés en 2026. L'abattement forfaitaire de 10 % est plafonné à 14 555 € (plancher 509 €).",
        "Le quotient familial est une part (célibataire sans enfant).",
        "Les cotisations salariales sont simplifiées à environ 22 % jusqu'au PASS de 48 060 € et 10,5 % au-delà. Ce n'est pas le détail URSSAF (CSG, CRDS, vieillesse, Agirc-Arrco).",
      ],
      faqs: [
        {
          question: "Comment passer du brut au net ?",
          answer:
            "Du brut partent les cotisations salariales puis l'impôt. Ici l'impôt suit le barème progressif après abattement de 10 %. Les cotisations sont une approximation, pas une fiche de paie URSSAF.",
        },
        {
          question: "Le simulateur gère-t-il le quotient familial ?",
          answer:
            "Non. Une seule part. Mariage, pacs et enfants changent le nombre de parts et donc l'impôt.",
        },
        {
          question: "Pourquoi les cotisations sont-elles arrondies ?",
          answer:
            "Le vrai bulletin mélange CSG/CRDS, vieillesse, Agirc-Arrco et d'autres lignes. Le modèle retient 22 % jusqu'au PASS puis 10,5 %. Le net peut donc s'écarter de quelques dizaines d'euros.",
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
          title: "Cotisations : approximation",
          body: "Pas de CSG déductible à part, pas d'Agirc-Arrco, pas de réduction Fillon côté employeur. 22 % jusqu'au PASS 2026 (48 060 €), 10,5 % au-dessus. Le net affiché n'est pas une fiche de paie.",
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
      lead: "Escriba el sueldo bruto mensual. El modelo usa la escala general de retención 2026 y el 6,5 % de cotización hasta 61.214,40 € al año.",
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
      ],
      guideLink: "Guía del sueldo neto",
      faqHeading: "Preguntas frecuentes",
      faqCount: (n) => `${n} respuestas`,
      caveats: [
        "La escala es la general estatal más autonómica de retención. Madrid suele quedar por debajo; Cataluña y Valencia, por encima.",
        "Solo entra el mínimo personal de 5.550 €. No están el mínimo familiar ni el de descendientes.",
      ],
      faqs: [
        {
          question: "¿Cómo se calcula el sueldo neto en España?",
          answer:
            "Del bruto salen la cotización a la Seguridad Social y la retención de IRPF. Esta calculadora usa la escala general 19/24/30/37/45/47 y el 6,5 % hasta el tope de bases.",
        },
        {
          question: "¿Vale para todas las comunidades autónomas?",
          answer:
            "No. Cada comunidad puede mover su tramo. El resultado se acerca a la escala general de retención, no a un modelo autonómico concreto.",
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
          body: "Mínimo por descendientes, discapacidad, reducción por rendimientos del trabajo y el tramo autonómico propio. Por eso una nómina real de Madrid o Cataluña no coincidirá al céntimo.",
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
        "Calculadora de sueldo neto e ISR para México. España está en /es: el IRPF no sirve para el ISR. El IMSS del motor es una aproximación.",
      cta: "Calcular sueldo neto",
      sampleNote: "Ejemplo del motor · $25,000 brutos al mes",
      tools: [
        {
          href: "/es-mx/sueldo-neto",
          title: "Sueldo neto / ISR",
          note: "2026",
          body: "Bruto mensual. ISR con tarifa anual del Anexo 8, subsidio al empleo e IMSS aproximado.",
        },
        {
          href: "/es-mx/sueldo-neto/guia",
          title: "Guía del ISR",
          note: "Anexo 8",
          body: "Tarifa anual, no la tabla mensual por 12. Tope del subsidio e IMSS al 2.875 %.",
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
        "Calcule el sueldo neto en México 2026: ISR con tarifa anual Anexo 8, subsidio al empleo e IMSS aproximado, en pesos.",
      lead: "Capture el sueldo bruto mensual. El ISR usa la tarifa anual oficial, no la tabla de retenciones mensuales multiplicada por 12.",
      breadcrumbs: [
        { label: "Inicio", href: "/es-mx" },
        { label: "Sueldo neto" },
      ],
      grossLabel: "Sueldo bruto mensual",
      netLabel: "Sueldo neto mensual",
      taxLabel: "ISR (anual / 12)",
      socialLabel: "IMSS (aproximado)",
      monthGross: "Bruto del mes",
      monthNet: "Neto del mes",
      yearGross: "Bruto anual",
      yearNet: "Neto anual",
      empty: "Indique el bruto mensual para ver ISR, IMSS y neto.",
      copy: "Copiar enlace del resultado",
      yearPrefix: "En el año: ",
      exampleTitle: "Ejemplo",
      sourcesTitle: "Fuentes 2026",
      sourceLabels: ["SAT Anexo 8 RMF 2026 (tarifas ISR, DOF 28 dic 2025)"],
      guideLink: "Guía del ISR y el sueldo neto",
      faqHeading: "Preguntas frecuentes",
      faqCount: (n) => `${n} respuestas`,
      caveats: [
        "Los tramos de ISR son la tarifa anual del Anexo 8 (arts. 97 y 152 LISR), no la tabla mensual × 12.",
        "El subsidio al empleo se modela como un crédito de unos $6,428 al año si el ingreso no pasa de $137,912 ($11,493 al mes).",
        "El IMSS se aproxima al 2.875 % del sueldo hasta 25 UMA. La tarifa obrero-patronal real es más fina.",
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
            "No. Es un 2.875 % hasta 25 UMA. Prestaciones en dinero, infonavit y el desglose por rama no entran.",
        },
      ],
      guideTitle: "Guía del ISR 2026",
      guideDescription:
        "Tarifa anual Anexo 8, subsidio al empleo e IMSS aproximado en la calculadora de sueldo neto de México.",
      guideLead:
        "El motor anualiza el mes × 12, aplica la tarifa del Anexo 8 y un IMSS simplificado.",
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
          body: "2.875 % hasta 25 UMA (UMA mensual 2026 $3,566.22). No sustituye el cálculo de la cédula de determinación.",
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
        "Calcolo dello stipendio netto per il 2026 e calcolatore IVA. Le detrazioni da lavoro dipendente non sono nel motore: sotto i 20.000 € l'imposta è sovrastimata.",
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
          body: "Aliquota centrale al 33 % nel 2026, detrazioni assenti, massimale INPS.",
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
      lead: "Inserisci il lordo mensile. IRPEF a scaglioni 23/33/43 e INPS 9,19 % fino a 56.224 €.",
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
      ],
      guideLink: "Guida allo stipendio netto",
      faqHeading: "Domande frequenti",
      faqCount: (n) => `${n} risposte`,
      caveats: [
        "No tax area e detrazioni da lavoro dipendente non sono modellate: sotto circa 20.000 € l'imposta è troppo alta.",
        "La legge di bilancio 2026 ha portato l'aliquota centrale dal 35 % al 33 %. Il recupero sopra 200.000 € non c'è.",
        "INPS: 9,19 % fino a 56.224 €, 10,19 % fino al massimale di 122.295 €, poi si ferma.",
      ],
      faqs: [
        {
          question: "Come si calcola il netto in busta paga?",
          answer:
            "Dal lordo si tolgono INPS e IRPEF. Qui l'IRPEF usa 23 % / 33 % / 43 % senza detrazioni, quindi i redditi bassi pagano più del vero.",
        },
        {
          question: "Perché manca la detrazione da lavoro?",
          answer:
            "La curva delle detrazioni e il clawback sopra 200.000 € non sono in questo motore. Meglio omettere che inventare la formula.",
        },
      ],
      guideTitle: "Guida allo stipendio netto 2026",
      guideDescription:
        "IRPEF 23/33/43, INPS e i limiti del calcolo dello stipendio netto.",
      guideLead: "Il motore annualizza il mese × 12 e applica scaglioni e INPS senza detrazioni.",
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
          title: "Detrazioni assenti",
          body: "Senza detrazione da lavoro il netto è pessimistico sotto i 20.000 € lordi. Non usarlo come sostituto del CUD.",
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
        "Bereken netto loon 2026 uit Box 1, plus btw 21 %. Heffingskortingen zitten niet in het model.",
      h1: "Wat blijft er van je bruto over?",
      intro:
        "Bruto-netto rekenen voor 2026 en een btw-calculator. De algemene heffingskorting en arbeidskorting ontbreken, dus lage en middeninkomens betalen hier te veel belasting.",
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
          body: "Tarieven, volksverzekeringen in schijf 1, en waarom de kortingen ontbreken.",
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
      lead: "Vul het maandbruto in. Box 1 combineert inkomstenbelasting en premies volksverzekeringen. Heffingskortingen zitten er niet in.",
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
      sourceLabels: ["Belastingdienst: Box 1-tarieven 2026"],
      guideLink: "Gids bruto-netto",
      faqHeading: "Veelgestelde vragen",
      faqCount: (n) => `${n} antwoorden`,
      caveats: [
        "De algemene heffingskorting en de arbeidskorting ontbreken. Daardoor is de belasting op lage en middeninkomens te hoog.",
        "De eerste schijf bevat de premie volksverzekeringen (27,65 %). Daarom is er geen aparte sociale-premielijn.",
      ],
      faqs: [
        {
          question: "Hoe reken ik bruto om naar netto?",
          answer:
            "Box 1 heft 35,75 % tot € 38.883, 37,56 % tot € 78.426 en 49,50 % daarboven. Zonder heffingskortingen blijft er minder over dan op een echte strook.",
        },
        {
          question: "Waar zijn de heffingskortingen?",
          answer:
            "Die hangen af van leeftijd, arbeid en inkomen. Ze staan niet in deze rekenkern. Het netto is dus een bovengrens van de heffing, geen loonstrook.",
        },
      ],
      guideTitle: "Gids bruto-netto 2026",
      guideDescription:
        "Box 1-tarieven, volksverzekeringen in schijf 1, en de ontbrekende heffingskortingen.",
      guideLead:
        "De rekenkern annualiseert de maand × 12 en past alleen de Box 1-schijven toe.",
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
          body: "Zonder algemene heffingskorting en arbeidskorting is het netto te laag voor de meeste werknemers. Dat staat bewust in beeld.",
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
        "2026年の給与手取り（所得税・社会保険）と消費税10%。住民税は含みません。",
      h1: "額面から手取りはいくら？",
      intro:
        "月額の額面から所得税と社会保険料を引いた手取りと、消費税の加算・抜取。住民税（約10%）と給与所得控除の細かい階段は、このエンジンには入っていません。",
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
          body: "基礎控除、給与所得控除の近似、住民税を入れない理由。",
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
        "給料の手取りシミュレーター2026。月額の額面から所得税・復興税・社会保険を引いた手取りを円で表示します。住民税は含みません。",
      lead: "月額の額面を入れてください。年額は×12です。住民税と給与所得控除の実額階段は入っていません。",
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
        "国税庁 復興特別所得税 2.1%",
      ],
      guideLink: "所得税の案内を読む",
      faqHeading: "よくある質問",
      faqCount: (n) => `${n}件`,
      caveats: [
        "基礎控除は総所得489万円以下で104万円。所得が上がると67万 / 62万 / 48万円に下がります。このエンジンは一律104万円です。",
        "給与所得控除は給与の30%（下限74万円、上限195万円）の近似です。実際の階段とはずれます。",
        "社会保険は東京の被保険者負担の目安（約14.69%）で、厚生年金は年収780万円、健保は1668万円で頭打ちになります。",
        "復興特別所得税2.1%は国税に上乗せしています。住民税（所得割・均等割でおおむね10%）は含みません。",
      ],
      faqs: [
        {
          question: "手取りはどう出していますか？",
          answer:
            "月額×12を年収とし、社会保険を引いたあと給与所得控除と基礎控除を近似し、税率5〜45%と復興税2.1%を掛けます。住民税は足していません。",
        },
        {
          question: "なぜ住民税がないのですか。",
          answer:
            "住民税は市区町村で均等割が違い、所得割の計算も国税とずれます。確認できない近似は載せません。手取りは国税＋社会保険までです。",
        },
      ],
      guideTitle: "手取り計算の案内 2026",
      guideDescription:
        "所得税の税率、基礎控除、給与所得控除の近似、復興税、住民税を入れない理由。",
      guideLead: "シミュレーターが使う仮定と、使わない項目をそのまま書きます。",
      guideSections: [
        {
          title: "税率",
          body: "195万円まで5%、330万円まで10%、695万円まで20%、900万円まで23%、1800万円まで33%、4000万円まで40%、それ以上45%。その国税に復興特別所得税2.1%を乗せます。",
        },
        {
          title: "控除の近似",
          body: "給与所得控除は30%（74万〜195万円）。基礎控除は104万円固定で、高所得の段階減額は未実装です。",
        },
        {
          title: "住民税",
          body: "所得割10%前後と均等割は手取りに入れていません。額面から「通帳に入る金額」までは届きません。",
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
