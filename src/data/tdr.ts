export type StoryFormat = "Essay" | "Review" | "Briefing" | "Dispatch" | "Conversation" | "Notebook";

export type Article = {
  slug: string;
  route: string;
  format: StoryFormat;
  section: "Statecraft" | "Humanities";
  title: string;
  dek: string;
  author: string;
  authorSlug: string;
  date: string;
  readTime: string;
  topic: string;
  art: "window" | "paper" | "river" | "room" | "signal" | "archive";
  featured?: boolean;
  body: string[];
  pullQuote?: string;
  sourcePending?: boolean;
  cover?: string;
  coverCredit?: string;
};

export const authorBio = "Zohaib Qaiser is the Editor-in-Chief of The Divan Review and a columnist for Pakistan Today, writing on international law, governance, economics, and public policy. His work spans policy research, editorial leadership, and working papers (including research indexed via ORCID), with a focus on institutional accountability and clear argument.";

export const site = {
  name: "The Divan Review",
  shortName: "TDR",
  tagline: "Beyond manufactured consensus.",
  origin: "Independent editorial project · Open access",
  canonical: "https://tdr-pk.vercel.app",
  edition: "Editorial launch",
  date: "28 December 2026",
} as const;

export const articles: Article[] = [
  {
    slug: "taxation",
    route: "/articles/taxation/",
    format: "Briefing",
    section: "Statecraft",
    title: "Why Does the Taxman Find Some Pakistanis and Miss Others?",
    dek: "Pakistan needs revenue, but it also needs a tax system people can understand and have reason to trust.",
    author: "Zohaib Qaiser",
    authorSlug: "zohaib-qaiser",
    date: "28 December 2026",
    readTime: "8 min read",
    topic: "Public finance",
    art: "archive",
    cover: "/covers/taxation-photo.jpg",
    coverCredit: "Photo: VoxDev / Turning paper trails into revenue",
    featured: true,
    body: [
      "Imagine payday. Your salary lands in your account and, for a moment, you feel the relief of having worked hard for it. Then you open your payslip and notice how much has gone to tax. For many salaried workers, the feeling is similar: the state knows exactly where to find you.",
      "That is where Pakistan’s tax debate should begin—not with the claim that ordinary people do not want to pay, but with a fair question: why does the system seem so certain about collecting from some people while struggling to see so much other economic activity?",
      "Pakistan does need tax revenue to fund its public expenditures. But when the taxing system relies too heavily on the people and businesses already registered instead of expanding its tax base, it will continue to feel unfair to the general public.",
      "The informal economy is part of this problem, but it is not one single group of tax evaders. A small shopkeeper may avoid registration because the paperwork is confusing or the cost of compliance is high. A worker below the income-tax threshold simply does not owe income tax. Some larger businesses or wealthy individuals may choose not to report activity they can afford to declare.",
      "In FY2024-25, direct taxes made up 49.3 per cent of FBR collection, while indirect taxes accounted for 50.7 per cent. A tax deducted from a salary is visible. A sales tax may be included in the price of flour, soap, or a phone, so customers may feel its effect without seeing a separate deduction.",
      "An IMF review points to agriculture as an important example: the sector accounted for 24.6 per cent of value added in the analysis cited, while its effective tax rate was 0.3 per cent. This is an argument for applying fair rules across all sectors and ensuring those rules are implemented.",
      "If we want small businesses to register, registration should be simple, work on a phone, and offer guidance in Urdu and provincial languages. Enforcement should be fair and based on reliable information. The FBR and provincial tax authorities also need to work together.",
      "The question is not simply whether the state can collect more. It is whether it can make paying tax easier, apply the rules fairly, and show families what their contribution helps provide.",
    ],
    pullQuote: "The question is not simply whether the state can collect more. It is whether it can make paying tax easier, apply the rules fairly, and show families what their contribution helps provide.",
  },
  {
    slug: "the-trap-of-the-paper-degree",
    route: "/articles/the-trap-of-the-paper-degree/",
    format: "Essay",
    section: "Humanities",
    title: "The Trap of the \"Paper Degree\": Inside Pakistan’s Broken Youth Employment Engine",
    dek: "An article examining the distance between educational credentials and meaningful youth employment in Pakistan.",
    author: "Zohaib Qaiser",
    authorSlug: "zohaib-qaiser",
    date: "28 December 2026",
    readTime: "8 min read",
    topic: "Education and work",
    art: "room",
    cover: "/covers/employment-photo.jpg",
    coverCredit: "Photo: GIZ / Support to technical and vocational education in Pakistan",
    body: [
      "Pakistan’s job market presents a paradox. A World Bank analysis of 2000–17 found that each one per cent of GDP growth was associated with about 0.65 per cent growth in employment. Yet growth alone did not guarantee productive, secure work, and the latest Labour Force Survey puts unemployment at 7.1 per cent in 2024-25.",
      "Three structural weaknesses help explain the gap between employment and opportunity: pervasive informality; an education and training system that does not reliably connect to what employers need; and slow structural transformation.",
      "Better schooling and skills matter, but they are not a substitute for investment, growing firms, or stable demand. Training thousands for occupations with few vacancies can produce certificates without employment. Skills policy must work alongside reforms that expand productive activity.",
      "Pakistan should strengthen foundational learning, introduce applied learning in secondary school, keep academic and vocational routes open to one another, build modular portable qualifications around demonstrated competence, and make paid workplace learning normal.",
      "This agenda needs a demand-side partner. Export policy should reward domestic value addition and labour-absorbing supply chains. Industrial and SME policy should identify constraints such as power costs, finance, logistics, and unpredictable rules and remove them transparently.",
      "Pakistan’s large working-age cohort is an asset only when people can turn education into productive employment. The choice is not between education and industry, or between skills and jobs. Pakistan needs both sides of the bargain: young people equipped to contribute, and firms able to offer them a future.",
    ],
    pullQuote: "The choice is not between education and industry, or between skills and jobs. Pakistan needs both sides of the bargain.",
  }
];

export const authors = [
  { name: "Zohaib Qaiser", slug: "zohaib-qaiser", role: "Editor-in-Chief", bio: authorBio, articleSlugs: articles.map((article) => article.slug) },
];

export const topics = [
  { name: "Public finance", slug: "public-finance", description: "Tax, revenue, and the institutions that govern economic life.", articleSlugs: ["taxation"] },
  { name: "Education and work", slug: "education-and-work", description: "Credentials, opportunity, and the conditions of meaningful employment.", articleSlugs: ["the-trap-of-the-paper-degree"] },
];

export const sections = ["Statecraft", "Humanities", "Tech & Society"];

export function findArticle(slug: string) { return articles.find((article) => article.slug === slug); }
export function articlesForSection(section: string) { return articles.filter((article) => article.section.toLowerCase() === section.toLowerCase()); }
