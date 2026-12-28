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
      "That is where Pakistan’s tax debate should begin not with the claim that ordinary people do not want to pay, but with a fair question: why does the system seem so certain about collecting from some people while struggling to see so much other economic activity?",
      "Pakistan does need tax revenue to fund its public expenditures. But when the taxing system relies too heavily on the people and businesses already registered instead of expanding its tax base, it will continue to feel unfair to the general public. The answer is not simply to collect more from an already narrower tax base; instead, it is to make the rules easier to understand and apply them more fairly to encourage more informal sector businesses to join the tax base.",
      "The informal economy is part of this problem, but it is not one single group of tax evaders. A small shopkeeper may avoid registration because the paperwork is confusing, the cost of compliance is very high for them, or the benefits are hard to see. A worker earning below the income-tax threshold simply doesn't owe income tax at all. And some larger businesses or wealthy individuals may choose not to report activity they can afford to declare. These situations should not be treated as if they are the same.",
      "That distinction matters a lot. If the first response to informality is only a threat of penalties, the smallest businesses may run further from the system. If the state makes registration simple, offers clear rules and follows through on fair enforcement, more people may have a reason to come in; that’s something that is very urgent to accomplish.",
      "The tax figures show why the public debate can feel confusing. In FY2024-25, direct taxes made up 49.3 per cent of FBR collection, while indirect taxes accounted for 50.7 per cent. That is a near-even split in the federal tax mix. But the split alone does not tell us who ultimately bears the cost. A tax deducted from a salary is visible. A sales tax may be included in the price of flour, soap, or a phone, so customers may feel its effect without seeing a separate deduction.",
      "A lower-income family usually has to spend a larger share of its income on everyday needs than a wealthier family does. That does not mean every sales tax has the same effect, or that tax is the only reason prices rise. Pakistan’s annual inflation was 10.26 per cent in September 2026, according to the Pakistan Bureau of Statistics. That is the overall price increase; it cannot be blamed on indirect taxes alone. But when a tax raises the price of goods, people cannot easily stop buying; the pressure on household budgets has increased a lot.",
      "There is also a question of who is being taxed, and who is not taxed effectively. An IMF review of Pakistan points to agriculture as an important example: the sector accounted for 24.6 per cent of value added in the analysis cited, while its effective tax rate was 0.3 per cent. Agricultural income tax is a provincial governmental responsibility, and the IMF says collection has remained below expectations amid implementation and enforcement problems. This is not an argument for burdening small farmers who are already struggling. It is an argument for applying fair rules across all sectors and for provincial governments to ensure those rules are actually being implemented.",
      "If we want small businesses to register, the first step should be making registration simple. A shopkeeper shouldn’t need to hire an accountant just to understand a form or figure out when to file. The process should work on a phone, the guidance should be available in Urdu and provincial languages, and small businesses should have one clear calendar and a straightforward way to fix honest mistakes. As a business grows, it can move into the regular tax system. Registration should also bring something useful with it, like access to finance, training, or public contracts, not just another form to fill in.",
      "Enforcement matters too, but it should be fair and based on reliable information. If records point to a repeated gap between what a business reports and what it appears to earn, officials should look into it and give the business a chance to explain. The FBR and provincial tax authorities also need to work together. A small business should not have to untangle overlapping rules just to do the right thing.",
      "Taxes included in everyday purchases can put pressure on household budgets, especially when families have little room to cut back. The government should consider how to protect essential needs and make support available to families who need it. It should also explain, plainly, what tax money pays for. People are more likely to understand why taxes are collected when they can see how that money supports services in their communities.",
      "The question is not simply whether the state can collect more. It is whether it can make paying tax easier, apply the rules fairly, and show families what their contribution helps provide. Pakistan needs revenue, but it also needs a tax system people can understand and have reason to trust."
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
      "Pakistan’s job market presents a paradox. A World Bank analysis of 2000–17 found that each one per cent of GDP growth was associated with about 0.65 per cent growth in employment strong job creation by international comparison. Yet growth alone did not guarantee productive, secure work, and the latest Labour Force Survey puts unemployment at 7.1 per cent in 2024-25. The historical elasticity is not a current forecast; it is a reminder that the debate must ask not only how many jobs appear, but what kind of work the economy creates.",
      "Three structural weaknesses help explain the gap between employment and opportunity. First, informality remains pervasive. Millions earn a living in work with low productivity, limited protection and little access to finance or training. Such workers may be counted as employed, but they often cannot build stable careers or move into higher-value activity. The scale of informal work also makes it harder for the state to enforce standards and broaden the tax base.",
      "Second, education and training do not reliably connect to what employers need. Pakistan’s skills system has too often rewarded enrolment and certificates, rather than verified competence, workplace experience and placement; this is something I personally experienced. Employers then report gaps, while graduates search for work that fits their qualifications. The mismatch runs in both directions: young people need relevant skills, but firms also need reasons and capacity to expand and hire.",
      "Third, structural transformation is slow. Agriculture’s share of employment declined from 37.4 per cent in 2020-21 to 33.1 per cent in 2024-25, while manufacturing’s share barely changed, from 14.9 to 14.8 per cent. Trade and services have absorbed more workers, but not every service job is productive or secure. Pakistan needs faster movement into higher-productivity industry and modern services, as well as productivity gains within agriculture and small firms.",
      "This is where supply-side policy must become more disciplined. Better schooling and skills matter; they are not a substitute for investment, growing firms or stable demand. Training thousands for occupations with few vacancies can produce certificates without employment. A 2026 review by Haldar likewise argues that skills policy cannot resolve youth unemployment in isolation; it must work alongside reforms that expand productive activity. The point is not to abandon training, but to connect it to jobs that exist or to sectors with a credible path to create them.",
      "Pakistan should begin with five practical changes. First, strengthen foundational learning in every school: reading, numeracy, communication and problem-solving. Without these, specialised training quickly becomes obsolete and won't help the economy. Second, introduce applied learning in secondary school through projects linked to local production, technology and services, rather than treating career education as a last-minute headache.",
      "Third, keep academic and vocational routes open to one another. A student who chooses technical study should still be able to advance to higher education; a vocational certificate should not become a second-class track for poorer children. Fourth, build modular, portable qualifications around demonstrated competence, assessed independently and recognised across provinces. Update them with employers, technical institutes and workers’ representatives.",
      "Fifth, make workplace learning normal. Pay apprentices, share training costs with firms, and target support to small and medium-sized enterprises that take on young workers, improve productivity, and create additional jobs. Tie public payments to independently verified completion, placement, and earnings at six and 12 months, not merely to the number of trainees enrolled. Publish results by gender and district. Use sunset clauses and evaluation to prevent subsidies from paying firms for hires they would have made anyway. Evidence from youth-employment programmes shows that design and local conditions matter; no single intervention works everywhere.",
      "This agenda needs a demand-side partner. Pakistan’s Jobs Diagnostic cautions against assuming that exports or private investment automatically translate into broad-based employment. Export policy should reward domestic value addition and labor-absorbing supply chains. Industrial and SME policy should identify constraints power costs, finance, logistics, unpredictable rules and remove them transparently. This is not a case for permanent protection or indiscriminate subsidies. It is a case for measurable support to firms that can become more productive and employ more people.",
      "The fiscal payoff is plausible, not guaranteed. Coordinated reforms that raise productivity and employment can support economic growth. If more workers earn higher incomes and more firms expand and formalise, taxable wages, profits and consumption may also grow. But the cited studies do not directly estimate how much extra tax revenue a curriculum or apprenticeship programme would generate. Government should measure that link rather than promise it: track programme costs, job retention, earnings, firm performance and tax receipts over time.",
      "Pakistan’s large working-age cohort is an asset only when people can turn education into productive employment. That is the demographic dividend. It will not arrive automatically. Poorly designed programmes can waste public money and deepen frustration; evidence on youth employment interventions shows that effects vary with programme design and context. The choice is not between education and industry, or between skills and jobs. Pakistan needs both sides of the bargain: young people equipped to contribute, and firms able to offer them a future. References [1] Pakistan Jobs Diagnostic: Promoting Access to Quality Jobs for All. https://openknowledge.worldbank.org/entities/publication/838a3e72-427e-56bc-9793-83c1af5603e5 [2] Pakistan Economic Survey 2025–26, Labour Market Statistics. https://www.finance.gov.pk/survey/chapter_26/12_Population.pdf [3] Pakistan Skills Assessment for Economic Growth. https://documents1.worldbank.org/curated/en/715431572928556100/pdf/Pakistan-Skills-Assessment-for-Economic-Growth.pdf [4] Employment Generation Challenges and Strategies for Pakistan: A Diagnostic Analysis. https://journal.uii.ac.id/Unisia/article/view/22751 [5] Youth Unemployment and Economic Growth in Developing Economies: A Review of Structural Drivers and Policy Interventions. https://bluemarkpublishers.com/index.php/RJBE/article/view/1099 [6] Interventions to Improve the Labour Market Outcomes of Youth: A Systematic Review. https://doi.org/10.4073/csr.2017.12"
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
