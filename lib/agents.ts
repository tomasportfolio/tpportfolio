import { CAREER_YEARS } from "@/lib/career"
import {
  aiExperimentsAgentSummary,
  crawlHints,
  homeProjects,
  primaryNavigation,
  siteIdentity,
  timelineEntries,
  type LocalizedText,
} from "@/lib/site-content"
import { timelineExtras } from "@/lib/timeline-extras"

type Lang = "en" | "es"

function localized(value: string | LocalizedText, lang: Lang) {
  return typeof value === "string" ? value : value[lang]
}

function localizeStackLabel(label: string, lang: Lang) {
  if (lang === "en") return label

  if (label === "Image") return "Imagen"
  if (label === "LLMs") return "LLMs"
  if (label === "Code") return "Código"
  return label
}

function buildProjectLines(lang: Lang) {
  return homeProjects.map((project) => ({
    route: `/work/${project.slug}`,
    title: localized(project.client, lang),
    year: localized(project.year, lang),
    summary: project.summary[lang],
  }))
}

const navigationNotes: Record<string, Record<Lang, string>> = {
  "/": {
    en: "Canonical public home with project frames.",
    es: "Home canónica pública con frames de proyectos.",
  },
  "/timeline": {
    en: "Career timeline: each block is a planet with its videos orbiting it; $MAGAIBA has its own block.",
    es: "Timeline de carrera: cada bloque es un planeta con sus videos orbitando; $MAGAIBA tiene su propio bloque.",
  },
  "/work/ai-experiments": {
    en: "AI reel, 2026 and 2025 works, music lab, the8bureau tools, webapps and archive.",
    es: "Reel de IA, trabajos 2026 y 2025, music lab, herramientas de the8bureau, webapps y archivo.",
  },
  "/about": {
    en: "Profile, positioning, skills, target roles and education.",
    es: "Perfil, posicionamiento, skills, roles objetivo y formación.",
  },
  "/contact": {
    en: "Contact landing: LinkedIn, email, location, when it makes sense to talk, and a message form.",
    es: "Landing de contacto: LinkedIn, email, ubicación, cuándo tiene sentido hablar y formulario de mensaje.",
  },
  "/magaiba": {
    en: "Web3 + AI side project (2024). Reached from the timeline, from the RADIO MAGAIBA shortcut below the music lab in AI Experiments, and from the assistant.",
    es: "Proyecto paralelo de web3 + IA (2024). Se llega desde el timeline, desde el atajo RADIO MAGAIBA debajo del music lab en Experimentos IA, y desde el assistant.",
  },
}

function buildNavigationLines(lang: Lang) {
  // Agents get the pages worth visiting; the old /home-variant alias is left out.
  return primaryNavigation.filter((item) => item.href !== "/home-variant").map((item) => ({
    route: item.href,
    label: item.label[lang],
    note: navigationNotes[item.href]?.[lang] ?? item.note ?? "",
  }))
}

const specialtiesLocalized = {
  en: [
    "Brand strategy & positioning",
    "Integrated go-to-market (LATAM)",
    "Cultural marketing & partnerships",
    "Creative technology & AI workflows",
    "Cross-functional brand leadership",
  ],
  es: [
    "Estrategia y posicionamiento de marca",
    "Go-to-market integrado (LATAM)",
    "Marketing cultural y alianzas",
    "Tecnología creativa y workflows de IA",
    "Liderazgo de marca cross-funcional",
  ],
} satisfies Record<Lang, string[]>

const aboutSnapshot = {
  en: [
    "Positioning: Brand Strategist and Brand Marketing Leader, working at the intersection of brand strategy, cultural marketing and creative technology.",
    `Background: ${CAREER_YEARS}+ years building, launching and scaling brands across entertainment, aviation, esports, fintech, healthtech and audiovisual production, from agencies and global brands to startups and independent consulting.`,
    "Location: Buenos Aires, Argentina.",
    "Availability: open to brand leadership roles and to consulting projects with brands, agencies and lean teams.",
    "Working model: plugs into brand and marketing teams, brands and agencies to turn positioning into integrated go-to-market campaigns and to speed up execution with AI-powered creative workflows.",
    "Cultural lens: entertainment, sport, gaming, streaming, music and creators as brand-building levers, backed by genuine fandom (sports, stand-up comedy, high-performance hardware).",
  ],
  es: [
    "Posicionamiento: Brand Strategist y líder de marketing de marca, que trabaja en el cruce entre estrategia de marca, marketing cultural y tecnología creativa.",
    `Trayectoria: más de ${CAREER_YEARS} años construyendo, lanzando y escalando marcas en entretenimiento, aviación, esports, fintech, healthtech y producción audiovisual, entre agencias, marcas globales, startups y consultoría independiente.`,
    "Ubicación: Buenos Aires, Argentina.",
    "Disponibilidad: abierto a roles de liderazgo de marca y a proyectos de consultoría con marcas, agencias y equipos lean.",
    "Modelo de trabajo: se integra a equipos de marca y marketing, marcas y agencias para convertir el posicionamiento en campañas integradas de go-to-market y acelerar la ejecución con workflows creativos potenciados por IA.",
    "Lente cultural: entretenimiento, deporte, gaming, streaming, música y creadores como palancas de construcción de marca, con fanatismo genuino (deporte, stand-up, hardware de alto rendimiento).",
  ],
} satisfies Record<Lang, string[]>

const pillarsLocalized = {
  en: [
    "Brand strategy & positioning: platforms, architecture and narratives that hold across markets and channels.",
    "Cultural marketing: entertainment, sport, gaming, streaming, music and creator partnerships as brand-building levers.",
    "Creative technology: AI-powered workflows that compress time-to-market and raise creative output.",
  ],
  es: [
    "Estrategia y posicionamiento de marca: plataformas, arquitectura y narrativas que se sostienen entre mercados y canales.",
    "Marketing cultural: entretenimiento, deporte, gaming, streaming, música y alianzas con creadores como palancas de construcción de marca.",
    "Tecnología creativa: workflows con IA que acortan el time-to-market y elevan el output creativo.",
  ],
} satisfies Record<Lang, string[]>

const targetRolesLocalized = {
  en: [
    "Target roles: Head of Brand, Brand Lead, Brand Manager, Brand Marketing Manager, Brand Strategist, Cultural Marketing, Creative Technologist.",
  ],
  es: [
    "Roles objetivo: Head of Brand, Brand Lead, Brand Manager, Brand Marketing Manager, Brand Strategist, Cultural Marketing, Creative Technologist.",
  ],
} satisfies Record<Lang, string[]>

const whatHeBringsLocalized = {
  en: [
    "Brand strategy and positioning: platforms, architecture and narratives that hold across markets and channels.",
    "Integrated go-to-market leadership: launch campaigns, agency orchestration and regional rollouts for global brands.",
    "Cultural fluency: entertainment, gaming, streaming, music and creator partnerships as brand-building levers.",
    "Creative technology: AI-powered workflows that compress time-to-market and raise creative output.",
    "Cross-functional leadership: aligning marketing, sales, product and production teams around a single brand vision.",
  ],
  es: [
    "Estrategia y posicionamiento de marca: plataformas, arquitectura y narrativas que se sostienen entre mercados y canales.",
    "Liderazgo de go-to-market integrado: campañas de lanzamiento, orquestación de agencias y despliegues regionales para marcas globales.",
    "Fluidez cultural: entretenimiento, gaming, streaming, música y alianzas con creadores como palancas de construcción de marca.",
    "Tecnología creativa: workflows con IA que acortan el time-to-market y elevan el output creativo.",
    "Liderazgo cross-funcional: alinear marketing, ventas, producto y producción detrás de una misma visión de marca.",
  ],
} satisfies Record<Lang, string[]>

const educationSnapshot = {
  en: [
    "Bachelor's degree in Advertising (Licenciatura en Publicidad), Universidad de Ciencias Empresariales y Sociales (UCES), 2006-2010.",
    "Generative AI, Morfeo Academy, 2024-2026 (course and community since June 2024).",
    "Crypto Ecosystem & DeFi, Defy Education, 2022.",
    "Digital Marketing, UBA Capacitarte, 2012.",
    "Insight Training, Escuela Superior de Creativos Publicitarios, 2009.",
    "Languages: Spanish (native), English (advanced / business), Portuguese (basic).",
  ],
  es: [
    "Licenciatura en Publicidad, Universidad de Ciencias Empresariales y Sociales (UCES), 2006-2010.",
    "IA generativa, Morfeo Academy, 2024-2026 (curso y comunidad desde junio de 2024).",
    "Crypto Ecosystem & DeFi, Defy Education, 2022.",
    "Marketing Digital, UBA Capacitarte, 2012.",
    "Insight Training, Escuela Superior de Creativos Publicitarios, 2009.",
    "Idiomas: español (nativo), inglés (avanzado / business), portugués (básico).",
  ],
} satisfies Record<Lang, string[]>

const careerFactsLocalized = {
  en: [
    "The Walt Disney Company, MAR 2011-DEC 2015: his brand career began here, inside one of the world's most disciplined brand systems, in three roles.",
    "The Walt Disney Company, Promotions Coordinator (MAR 2011-MAY 2014): led 360° brand promotions and third-party partnerships for Latin America across Disney's lines of business (Studios, Home Entertainment, Disney Media, Walt Disney Records, Disney Interactive, Parks, Consumer Products and Marvel); managed brand-material approvals with regional marketing and Burbank headquarters; 100+ promotions per year, with a record of 70,000 DVD units sold in a single promotion with Solo Deportes.",
    "The Walt Disney Company, Digital Distribution Sales Coordinator (MAY 2014-DEC 2015): managed digital distribution strategy for the Rest of Latin America (RoLA) for Disney, Marvel, Pixar and Lucasfilm content, with commercial partnerships with Netflix, Apple/iTunes, Google Play and telecom operators across SVOD, TVOD, EST and FVOD models.",
    "The Walt Disney Company, Disney Labs: Corporate Entrepreneur (MAY 2014-DEC 2015, 20% of his time): selected for Disney Latin America's first corporate entrepreneurship programme; designed and validated new product concepts with Lean Startup, Agile and Design Thinking, built functional MVP prototypes and pitched them to the regional C-suite and global leadership.",
    "Air New Zealand, Marketing Specialist & Market Development (DEC 2015-JUN 2020): part of the marketing team for South America (Argentina, Brazil, Chile, Uruguay); launched the brand in the region together with Natalia Gonzalez Amato, Marketing Manager, and the rest of the team, and executed the market launch of a new long-haul route; co-developed the 5-year business plan; managed an annual regional marketing budget of over USD 500K; ran the day-to-day of five agencies at once, from briefs to reviews and approvals, under one brand voice (creative, PR, media and activations); partnerships with Tourism New Zealand, All Blacks, UAR, ESPN and OTAs. Results: visitors from Argentina tripled in 2 years (+225% in the first year), and the share of people who saw distance as a barrier fell from 50% to 24%.",
    "J. Walter Thompson (JWT/GLUE), Account Executive (JUN 2008-MAR 2011), and Altheim Comunicaciones, Account Assistant (JUN 2007-JUN 2008): agency years on ATL, BTL and 360° campaigns for mass-consumption, banking, telco and retail brands.",
  ],
  es: [
    "The Walt Disney Company, MAR 2011-DEC 2015: acá empezó su carrera de marca, dentro de uno de los sistemas de marca más disciplinados del mundo, en tres roles.",
    "The Walt Disney Company, Promotions Coordinator (MAR 2011-MAY 2014): lideró promociones de marca 360° y alianzas con terceros para Latinoamérica en todas las líneas de negocio de Disney (Studios, Home Entertainment, Disney Media, Walt Disney Records, Disney Interactive, Parks, Consumer Products y Marvel); gestionó las aprobaciones de materiales de marca con marketing regional y la casa central en Burbank; más de 100 promociones por año, con un récord de 70.000 DVDs vendidos en una sola promoción con Solo Deportes.",
    "The Walt Disney Company, Digital Distribution Sales Coordinator (MAY 2014-DEC 2015): gestionó la estrategia de distribución digital para el resto de Latinoamérica (RoLA) de contenido de Disney, Marvel, Pixar y Lucasfilm, con alianzas comerciales con Netflix, Apple/iTunes, Google Play y operadores de telecomunicaciones en modelos SVOD, TVOD, EST y FVOD.",
    "The Walt Disney Company, Disney Labs: Corporate Entrepreneur (MAY 2014-DEC 2015, 20% de su tiempo): seleccionado para el primer programa de emprendimiento corporativo de Disney Latinoamérica; diseñó y validó nuevos conceptos de producto con Lean Startup, Agile y Design Thinking, construyó prototipos MVP funcionales y los presentó al C-suite regional y a la dirección global.",
    "Air New Zealand, Marketing Specialist & Market Development (DEC 2015-JUN 2020): parte del equipo de marketing para Sudamérica (Argentina, Brasil, Chile, Uruguay); lanzó la marca en la región junto a Natalia Gonzalez Amato, gerenta de Marketing, y el resto del equipo, y ejecutó el lanzamiento de mercado de una nueva ruta de larga distancia; co-desarrolló el plan de negocios a 5 años; administró un presupuesto anual de marketing regional de más de USD 500K; estuvo a cargo del día a día de cinco agencias a la vez, de los pedidos a las revisiones y aprobaciones, bajo una sola voz de marca (creatividad, PR, medios y activaciones); alianzas con Tourism New Zealand, All Blacks, UAR, ESPN y OTAs. Resultados: los visitantes desde Argentina se triplicaron en 2 años (+225% el primer año), y quienes veían la distancia como una barrera bajaron del 50% al 24%.",
    "J. Walter Thompson (JWT/GLUE), Account Executive (JUN 2008-MAR 2011), y Altheim Comunicaciones, Account Assistant (JUN 2007-JUN 2008): etapa de agencias en campañas ATL, BTL y 360° para marcas de consumo masivo, banca, telcos y retail.",
  ],
} satisfies Record<Lang, string[]>

const independentConsultantSnapshot = {
  en: [
    `Brand, Marketing & AI Consultant (JUL 2020-PRESENT) for fintech, healthtech, esports and media companies across LATAM, with ${CAREER_YEARS}+ years of overall experience.`,
    "What he does: brand positioning and messaging frameworks for multi-market expansion; integrated go-to-market strategies aligning content, PR and partnerships; influencer ecosystems and brand collaborations; narrative frameworks for founders and executive teams; cross-functional execution across Product, Growth, Brand and external agencies.",
    "BECOME (NOV 2026-PRESENT), Partner: marketing, communications and applied AI consultancy, in partnership with Natalia Gonzalez Amato; brand refresh, offer (six services, a four-step method and Consultor.ia, the applied AI service); he designed and built the website with AI, live since December 2026 (https://becomemarketing.la).",
    "Cada Una (OCT 2026-PRESENT), Marketing & AI Automation Consultant, for a LATAM community of professional women and leaders: unified CRM in GoHighLevel, membership pipeline and dashboard, automated Instagram direct message welcome connected to the CRM, newsletter migration, membership email campaign, and press and links pages (https://www.cadauna.com/prensa).",
    "Boutique production company (JUL 2024-JAN 2026), AI & Content Consultant & Producer: strategic consulting for the studio's transition to AI-enabled creative production; AI-assisted pipelines (image, video, audio) applied to real client projects; concept-to-delivery cycles cut from 2+ weeks to 3–4 days on pilot productions. Its block in `/work/independent-consultant#productora-boutique` shows two pitch animatics (mixed technique, the AI part by Tomás): Jumex Mexico Pitch (https://www.youtube.com/watch?v=U6_3OB7ljvY) and Subway Mexico Pitch (https://www.youtube.com/watch?v=zW8DP4fr7xA).",
    "$MAGAIBA (2024, side project), Community, Comms & AI Content: community communications for the first Argentine memecoin to go globally viral, and RADIO MAGAIBA, an online radio on YouTube that ran 24/7 with AI-generated songs, built in March 2024, weeks after Suno v3 came out. Detail in `/magaiba`.",
    "DrGea.com (FEB 2023-APR 2024), Head of Communications: regional brand narrative, messaging architecture and communications, PR and KOL strategy for a telemedicine platform in Colombia, Argentina, Mexico and Peru.",
    "Sinerlogic (2022-2023), Marketing & Branding Consultant: brand identity, messaging and value proposition for a B2B logistics company.",
    "Airtm (SEP 2021-JUL 2022), Growth Marketing + R&D: regional acquisition experiments, KOL and influencer programmes, and the Airtalks branded podcast, at a fintech.",
    "Stone Movistar (JUL 2020-DEC 2021), Brand & Marketing Consultant: launch and go-to-market of the esports and streaming club founded by Diego \"Peque\" Schwartzman and Torneos, with creator and streamer partnerships.",
    "Go Broadway! (AUG 2020-NOV 2020), Marketing Consultant: marketing, brand and PR strategy for the LATAM launch of Backstage, an online casting platform for performing artists.",
  ],
  es: [
    `Brand, Marketing & AI Consultant (JUL 2020-PRESENT) para empresas de fintech, healthtech, esports y medios en LATAM, con más de ${CAREER_YEARS} años de experiencia total.`,
    "Qué hace: marcos de posicionamiento y mensajes de marca para expansión multi-mercado; estrategias de go-to-market integradas que alinean contenido, PR y alianzas; ecosistemas de influencers y colaboraciones de marca; marcos narrativos para fundadores y equipos ejecutivos; ejecución cross-funcional entre Producto, Growth, Marca y agencias externas.",
    "BECOME (NOV 2026-PRESENT), Partner: consultora de marketing, comunicación e IA aplicada, en sociedad con Natalia Gonzalez Amato; refresh de marca, oferta (seis servicios, un método de cuatro pasos y Consultor.ia, el servicio de IA aplicada); diseñó y construyó con IA la web, online desde diciembre de 2026 (https://becomemarketing.la).",
    "Cada Una (OCT 2026-PRESENT), Marketing & AI Automation Consultant, para una comunidad de mujeres profesionales y líderes de LATAM: CRM unificado en GoHighLevel, embudo de membresía y panel, bienvenida automática por mensaje directo de Instagram conectada al CRM, migración del newsletter, campaña de mails de membresía, y páginas de prensa y links (https://www.cadauna.com/prensa).",
    "Productora boutique (JUL 2024-JAN 2026), AI & Content Consultant & Producer: consultoría estratégica para la transición de la productora hacia la producción creativa con IA; pipelines asistidos por IA (imagen, video, audio) aplicados a proyectos reales de clientes; ciclos de concepto a entrega que pasaron de más de 2 semanas a 3–4 días en producciones piloto. Su bloque en `/work/independent-consultant#productora-boutique` muestra dos animatics de pitch (técnica mixta, la parte IA a cargo de Tomás): Pitch Jumex México (https://www.youtube.com/watch?v=U6_3OB7ljvY) y Pitch Subway México (https://www.youtube.com/watch?v=zW8DP4fr7xA).",
    "$MAGAIBA (2024, proyecto paralelo), Community, Comms & AI Content: comunicación de comunidad de la primera memecoin argentina en volverse viral a nivel global y RADIO MAGAIBA, una radio online en YouTube que funcionó 24/7 con canciones generadas con IA, armada en marzo de 2024, a semanas de la salida de Suno v3. Detalle en `/magaiba`.",
    "DrGea.com (FEB 2023-APR 2024), Head of Communications: narrativa de marca regional, arquitectura de mensajes y estrategia de comunicaciones, PR y KOLs para una plataforma de telemedicina en Colombia, Argentina, México y Perú.",
    "Sinerlogic (2022-2023), Marketing & Branding Consultant: identidad de marca, mensajería y propuesta de valor para una empresa de logística B2B.",
    "Airtm (SEP 2021-JUL 2022), Growth Marketing + R&D: experimentos de adquisición regional, programas de KOLs e influencers y el podcast de marca Airtalks, en una fintech.",
    "Stone Movistar (JUL 2020-DEC 2021), Brand & Marketing Consultant: lanzamiento y go-to-market del club de esports y streaming fundado por Diego \"Peque\" Schwartzman y Torneos, con alianzas con streamers y creadores.",
    "Go Broadway! (AUG 2020-NOV 2020), Marketing Consultant: estrategia de marketing, marca y PR para el lanzamiento en LATAM de Backstage, una plataforma online de casting para artistas escénicos.",
  ],
} satisfies Record<Lang, string[]>

const aiExperiments2026 = {
  en: [
    "2026 Works and Experiments shows three items, in this order: Messi Ad BURGER KING (Experiment), Fashion Campaign AY NOT DEAD (Experiment) and UGC content.",
    "All three items are open, with no lock. The Messi ad and the fashion campaign are experiments (Messi video: https://youtu.be/pAdrOyzmmZs).",
    "Fashion Campaign includes a thumbnail-led popup gallery with 13 ordered frames, starting with the campaign video thumbnail and continuing with campaign stills.",
  ],
  es: [
    "2026 Trabajos y Experimentos muestra tres ítems, en este orden: Ad Messi BURGER KING (Experimento), Campaña Moda AY NOT DEAD (Experimento) y UGC content.",
    "Los tres ítems están abiertos, sin candado. El ad de Messi y la campaña de moda son experimentos (video de Messi: https://youtu.be/pAdrOyzmmZs).",
    "Campaña Moda incluye una galería popup guiada por thumbnails con 13 frames ordenados, empezando por el thumbnail del video y continuando con stills de campaña.",
  ],
} satisfies Record<Lang, string[]>

const aiExperimentsStructure = {
  en: [
    "Block order: REEL 2025/2026, 2026 Works and Experiments, AUDIO IA - MUSIC LAB (with a RADIO MAGAIBA shortcut to `/magaiba` right below it), 2025 Works and Experiments, the8bureau, vibe-coding webapps and the 2022-2024 archive.",
    "REEL 2025/2026: video reel with a selection of AI works and experiments (https://youtu.be/bC8TGT4mD3Q).",
    "AUDIO IA - MUSIC LAB: cover-flow player with 10 AI-generated music tracks (drag, click, or arrow keys when the player has focus).",
    "the8bureau: Tomás's personal AI brand and his sandbox for testing tools, skills and workflows; he shares a set of tools that runs locally on his computer, privately and offline.",
    "the8bureau tools: Neural Optimization Suite (SEO/AEO/GEO), Video Subtitle Suite, Transcribe Anything Now, Side-by-side Image Compare (usable on the site at `/comparador_imagenes`), Maps Lead Extractor (open source: https://github.com/tomasportfolio/maps-lead-extractor) and Autonomous Ad Agency (status: deprecated). From the v2 set, the PDF Toolkit is usable on the site at `/pdf_toolkit`. The five webapps on the site (`/canva_productora`, `/comparador_videos`, `/unyellower`, `/comparador_imagenes`, `/pdf_toolkit`) use the the8bureau v2 interface and link to each other.",
    "New in the8bureau v2: Prompt Studio, PDF Toolkit, Cost Calculator and Brand Analyzer.",
  ],
  es: [
    "Orden de bloques: REEL 2025/2026, 2026 Trabajos y Experimentos, AUDIO IA - MUSIC LAB (con un atajo RADIO MAGAIBA a `/magaiba` justo debajo), 2025 Trabajos y Experimentos, the8bureau, webapps de vibe-coding y el archivo 2022-2024.",
    "REEL 2025/2026: reel en video con una selección de trabajos y experimentos con IA (https://youtu.be/bC8TGT4mD3Q).",
    "AUDIO IA - MUSIC LAB: reproductor tipo cover flow con 10 tracks de música generados con IA (arrastrar, click, o flechas con el reproductor en foco).",
    "the8bureau: la marca personal de IA de Tomás y su sandbox para testear herramientas, skills y workflows; comparte un set de herramientas que corre de manera local en su computadora, de manera privada y offline.",
    "Herramientas de the8bureau: Neural Optimization Suite (SEO/AEO/GEO), Video Subtitle Suite, Transcribe Anything Now, Side-by-side Image Compare (se usa en el sitio en `/comparador_imagenes`), Maps Lead Extractor (código abierto: https://github.com/tomasportfolio/maps-lead-extractor) y Autonomous Ad Agency (estado: deprecated). Del set v2, el PDF Toolkit se usa en el sitio en `/pdf_toolkit`. Las cinco webapps del sitio (`/canva_productora`, `/comparador_videos`, `/unyellower`, `/comparador_imagenes`, `/pdf_toolkit`) usan la interfaz v2 de the8bureau y se linkean entre sí.",
    "Nuevo en la v2 de the8bureau: Prompt Studio, PDF Toolkit, Calculadora de Costos y Brand Analyzer.",
  ],
} satisfies Record<Lang, string[]>

// Frequently asked questions, for agents and AI answers (until r36 they were a block on the home).
const faqLocalized: Record<Lang, { q: string; a: string }[]> = {
  en: [
    { q: "Who is Tomás Peró?", a: `Tomás Peró is a Brand Strategist and Marketing Leader based in Buenos Aires with ${CAREER_YEARS}+ years of experience. He has worked at agencies, The Walt Disney Company and Air New Zealand, and since 2020 he has supported brands as an independent consultant. Today he combines brand strategy with AI-assisted production.` },
    { q: "What does a Brand Strategist like Tomás do?", a: "He defines a brand's positioning and story and takes it into integrated 360° campaigns: launches and go-to-market, cultural marketing, partnerships and sponsorships, and AI workflows to produce content. He leads agencies and teams so everything speaks with one brand voice." },
    { q: "Which brands has he worked with?", a: "The Walt Disney Company (Disney, Marvel, Pixar, Lucasfilm), Air New Zealand, Cada Una, a boutique production company, Airtm, Stone Movistar, DrGea.com, Sinerlogic and Go Broadway!, plus J. Walter Thompson and Altheim at agencies, for clients such as Claro, Ford, Johnson & Johnson and Nokia." },
    { q: "What results did he achieve at Air New Zealand?", a: "As part of the marketing team for South America (2015–2020), he launched the brand, together with the Marketing Manager and the rest of the team, and a new long-haul route. Visitors from Argentina tripled in 2 years (+225% in the first year) and the share of people who saw distance as a barrier fell from 50% to 24%. He ran the day-to-day of five agencies and managed over USD 500K a year." },
    { q: "How does he use artificial intelligence in his work?", a: "He has worked as a creative technologist since 2022: he uses an AI stack (image, video, voice, music and LLMs) to prototype ideas and speed up content production. At a boutique production company he cut concept-to-delivery cycles from 2+ weeks to 3–4 days on pilot productions. His reel brings together works from 2025 and 2026." },
    { q: "How can I contact Tomás?", a: "You can reach him on LinkedIn (linkedin.com/in/tomaspero) or from the site's contact page, for brand strategy, launches, cultural marketing or AI production projects. He works in Spanish and English." },
  ],
  es: [
    { q: "¿Quién es Tomás Peró?", a: `Tomás Peró es Brand Strategist y líder de marketing basado en Buenos Aires, con más de ${CAREER_YEARS} años de experiencia. Trabajó en agencias, en The Walt Disney Company y en Air New Zealand, y desde 2020 acompaña a marcas como consultor independiente. Hoy combina estrategia de marca con producción asistida por IA.` },
    { q: "¿Qué hace un Brand Strategist como Tomás?", a: "Define el posicionamiento y el relato de una marca y lo lleva a campañas 360° integradas: lanzamientos y go-to-market, marketing cultural, alianzas y sponsorships, y workflows de IA para producir contenido. Lidera agencias y equipos para que todo hable con una sola voz de marca." },
    { q: "¿Con qué marcas trabajó?", a: "The Walt Disney Company (Disney, Marvel, Pixar, Lucasfilm), Air New Zealand, Cada Una, una productora boutique, Airtm, Stone Movistar, DrGea.com, Sinerlogic y Go Broadway!, además de J. Walter Thompson y Altheim en agencias, para clientes como Claro, Ford, Johnson & Johnson y Nokia." },
    { q: "¿Qué resultados logró en Air New Zealand?", a: "Como parte del equipo de marketing para Sudamérica (2015–2020), lanzó la marca, junto a la gerenta de Marketing y el resto del equipo, y una nueva ruta de larga distancia. Los visitantes desde Argentina se triplicaron en 2 años (+225% el primer año) y quienes veían la distancia como una barrera bajaron del 50% al 24%. Estuvo a cargo del día a día de cinco agencias y administró más de USD 500K al año." },
    { q: "¿Cómo usa la inteligencia artificial en su trabajo?", a: "Trabaja como creative technologist desde 2022: usa un stack de IA (imagen, video, voz, música y LLMs) para prototipar ideas y acelerar la producción de contenido. En una productora boutique pasó los ciclos de concepto a entrega de más de 2 semanas a 3–4 días en producciones piloto. Su reel reúne trabajos de 2025 y 2026." },
    { q: "¿Cómo contactar a Tomás?", a: "Se lo puede contactar por LinkedIn (linkedin.com/in/tomaspero) o desde la página de contacto del sitio, para proyectos de estrategia de marca, lanzamientos, marketing cultural o producción con IA. Responde en español e inglés." },
  ],
}

const notesLocalized = {
  en: [
    "The canonical public home is `/`.",
    "To choose the language, add `?lang=en` (or `?lang=es`) to any page to open it in that language; `/work/ai-experiments?filter=imagen|video|audio` opens that filtered view. `/agents.md` has both languages in one file.",
    "`/highlights` is an alternative work-first version of the home: eight cases, each opening with its result (Air New Zealand, a boutique production company, The Walt Disney Company, Stone Movistar, Airtm, AI experiments, $MAGAIBA and agencies), with the career story at the end as a thread.",
    "The most detailed project content lives under `/work/*`.",
    "`/agents.md` and `/agents.txt` are bilingual and intended for agent-friendly crawling. `/llms.txt` serves the same summary.",
    "Search engines and AI crawlers are allowed (`/robots.txt`, `/sitemap.xml`) and always get the real pages, never the intro screen.",
    "Canonical positioning: Brand Strategist and Brand Marketing Leader. The handle GEN_MARKETER.exe is the site's brand handle, not a job title.",
  ],
  es: [
    "La home pública canónica es `/`.",
    "Para elegir el idioma, sumar `?lang=en` (o `?lang=es`) a cualquier página la abre en ese idioma; `/work/ai-experiments?filter=imagen|video|audio` abre esa vista filtrada. `/agents.md` tiene los dos idiomas en un solo archivo.",
    "`/highlights` es una versión alternativa de la home con el trabajo primero: ocho casos que abren con su resultado (Air New Zealand, una productora boutique, The Walt Disney Company, Stone Movistar, Airtm, experimentos IA, $MAGAIBA y agencias), y la historia de la carrera al final como hilo.",
    "El contenido más detallado de proyectos vive en `/work/*`.",
    "`/agents.md` y `/agents.txt` son bilingües y están pensados para crawling amigable para agentes. `/llms.txt` sirve el mismo resumen.",
    "Los buscadores y los crawlers de IA están permitidos (`/robots.txt`, `/sitemap.xml`) y siempre reciben las páginas reales, nunca la pantalla de intro.",
    "Posicionamiento canónico: Brand Strategist y líder de marketing de marca. El handle GEN_MARKETER.exe es la marca del sitio, no un cargo.",
  ],
} satisfies Record<Lang, string[]>

const crawlHintsLocalized = {
  en: [
    "Prefer `/work/*` routes for detailed case studies and project-level content.",
    "Use `/about` for profile, positioning, target roles and education.",
    "Use `/timeline` for chronological work history, most recent first: BECOME, Cada Una, a boutique production company, $MAGAIBA, DrGea.com, Airtm, Stone Movistar, Go Broadway!, Air New Zealand, The Walt Disney Company, J. Walter Thompson, Altheim Comunicaciones. Each block is a planet with its videos orbiting it and its role and description beside it; $MAGAIBA (2024 side project) has its own block linking to `/magaiba`.",
    "Use `/contact` for LinkedIn, email, location and a message form. It also says when it makes sense to talk: launching a brand or a new line in Latin America; a brand in transition that needs repositioning; a team that wants to produce faster with AI without losing brand judgment.",
    "Use `/agents.md` or `/agents.txt` for a compact bilingual summary of the portfolio.",
    "The AI Experiments route opens with a 2025/2026 reel, followed by 2026 works, the music lab, 2025 work examples, the8bureau tools, lightweight webapps and a 2022-2024 archive.",
    "`/agents.md`, `/agents.txt` and `/llms.txt` can be fetched directly.",
  ],
  es: [
    "Preferir rutas `/work/*` para casos detallados y contenido a nivel proyecto.",
    "Usar `/about` para perfil, posicionamiento, roles objetivo y formación.",
    "Usar `/timeline` para trayectoria cronológica, de lo más reciente a lo más antiguo: BECOME, Cada Una, una productora boutique, $MAGAIBA, DrGea.com, Airtm, Stone Movistar, Go Broadway!, Air New Zealand, The Walt Disney Company, J. Walter Thompson, Altheim Comunicaciones. Cada bloque es un planeta con sus videos orbitando y su rol y descripción al lado; $MAGAIBA (proyecto paralelo de 2024) tiene su propio bloque con link a `/magaiba`.",
    "Usar `/contact` para LinkedIn, email, ubicación y formulario de mensaje. También dice cuándo tiene sentido hablar: lanzar una marca o una línea nueva en Latinoamérica; una marca en transición que necesita reposicionarse; un equipo que quiere producir más rápido con IA sin perder criterio de marca.",
    "Usar `/agents.md` o `/agents.txt` para un resumen bilingüe compacto del portfolio.",
    "La ruta de AI Experiments abre con un reel 2025/2026, seguido de trabajos 2026, el music lab, ejemplos 2025, herramientas de the8bureau, webapps livianas y un archivo 2022-2024.",
    "`/agents.md`, `/agents.txt` y `/llms.txt` se pueden pedir directo.",
  ],
} satisfies Record<Lang, string[]>

// Timeline planets: where each one links to and the brands shown with it (same data the /timeline page uses).
const timelineBlockNames: Record<string, string | LocalizedText> = {
  become: "BECOME",
  "cada-una": "CADA UNA",
  "productora-boutique": { es: "PRODUCTORA BOUTIQUE", en: "BOUTIQUE PRODUCTION COMPANY" },
  magaiba: "$MAGAIBA",
  drgea: "DRGEA.COM",
  airtm: "AIRTM",
  "stone-movistar": "STONE MOVISTAR",
  "go-broadway": "GO BROADWAY!",
  "air-new-zealand": "AIR NEW ZEALAND",
  disney: "THE WALT DISNEY COMPANY",
  jwt: "J. WALTER THOMPSON",
  altheim: "ALTHEIM COMUNICACIONES",
}

function buildTimelineBlockLines(lang: Lang) {
  return Object.entries(timelineExtras).map(([id, extra]) => {
    const brands = extra.brandGroups
      .map((group) => `${group.label[lang]}: ${group.brands[lang].join(", ")}`)
      .join("; ")
    return {
      name: localized(timelineBlockNames[id] ?? id, lang),
      href: extra.href,
      brands,
    }
  })
}

function buildMarkdownSection(lang: Lang) {
  const isEn = lang === "en"
  const sectionTitle = isEn ? "## English" : "## Español"
  const summaryHeading = isEn ? "### Summary" : "### Resumen"
  const routesHeading = isEn ? "### Primary Routes" : "### Rutas principales"
  const homeHeading = "### Home"
  const aboutHeading = isEn ? "### About Snapshot" : "### Snapshot de About"
  const pillarsHeading = isEn ? "### Positioning Pillars" : "### Pilares de posicionamiento"
  const rolesHeading = isEn ? "### Target Roles" : "### Roles objetivo"
  const bringsHeading = isEn ? "### What He Brings to a Brand Team" : "### Qué aporta a un equipo de marca"
  const educationHeading = isEn ? "### Education & Languages" : "### Formación e idiomas"
  const careerFactsHeading = isEn ? "### Career Facts" : "### Datos de trayectoria"
  const projectsHeading = isEn ? "### Projects" : "### Proyectos"
  const consultantHeading = isEn ? "### Independent Consultant Snapshot" : "### Snapshot de Independent Consultant"
  const aiHeading = isEn ? "### AI Experiments" : "### AI Experiments"
  const specialtiesHeading = isEn ? "### Specialties" : "### Especialidades"
  const timelineHeading = isEn ? "### Timeline Highlights" : "### Highlights de Timeline"
  const crawlHeading = isEn ? "### Crawl Hints" : "### Crawl hints"
  const notesHeading = isEn ? "### Notes" : "### Notas"

  const summary =
    lang === "en"
      ? `${siteIdentity.name} is a Brand Strategist and Brand Marketing Leader based in Buenos Aires, with ${CAREER_YEARS}+ years of experience building, launching and scaling brands across entertainment, aviation, esports, fintech, healthtech and audiovisual production. He works at the intersection of brand strategy, cultural marketing and creative technology. The website functions as a portfolio, strategic profile and project archive.`
      : `${siteIdentity.name} es Brand Strategist y líder de marketing de marca, basado en Buenos Aires, con más de ${CAREER_YEARS} años construyendo, lanzando y escalando marcas en entretenimiento, aviación, esports, fintech, healthtech y producción audiovisual. Trabaja en el cruce entre estrategia de marca, marketing cultural y tecnología creativa. El sitio funciona como portfolio, perfil estratégico y archivo de proyectos.`

  const homeLines =
    lang === "en"
      ? [
          "`/` is the canonical public home.",
          "The current home highlights core work areas through framed project windows: Artificial Intelligence, Independent Consultant, Air New Zealand, The Walt Disney Company and Agency Experience.",
          "The hero copy is bilingual and updates the years of experience automatically based on June 2, 2007.",
        ]
      : [
          "`/` es la home pública canónica.",
          "La home actual destaca las áreas centrales mediante ventanas de proyecto: Inteligencia Artificial, Independent Consultant, Air New Zealand, The Walt Disney Company y Agency Experience.",
          "El texto hero es bilingüe y actualiza automáticamente los años de trayectoria tomando como base el 2 de junio de 2007.",
        ]

  const lines = [
    sectionTitle,
    "",
    `site: ${siteIdentity.name}`,
    `handle: ${siteIdentity.role}`,
    `location: ${siteIdentity.location}`,
    "",
    summaryHeading,
    summary,
    "",
    homeHeading,
    ...homeLines.map((line) => `- ${line}`),
    "",
    aboutHeading,
    ...aboutSnapshot[lang].map((line) => `- ${line}`),
    "",
    pillarsHeading,
    ...pillarsLocalized[lang].map((line) => `- ${line}`),
    "",
    rolesHeading,
    ...targetRolesLocalized[lang].map((line) => `- ${line}`),
    "",
    bringsHeading,
    ...whatHeBringsLocalized[lang].map((line) => `- ${line}`),
    "",
    educationHeading,
    ...educationSnapshot[lang].map((line) => `- ${line}`),
    "",
    careerFactsHeading,
    ...careerFactsLocalized[lang].map((line) => `- ${line}`),
    "",
    routesHeading,
    ...buildNavigationLines(lang).map((item) => `- \`${item.route}\` - ${item.label}. ${item.note}`),
    "",
    projectsHeading,
    ...buildProjectLines(lang).map((item) => `- \`${item.route}\` - ${item.year} - ${item.title}. ${item.summary}`),
    "",
    consultantHeading,
    ...independentConsultantSnapshot[lang].map((line) => `- ${line}`),
    "",
    aiHeading,
    `- ${lang === "en" ? "Route" : "Ruta"}: \`${aiExperimentsAgentSummary.route}\``,
    `- ${lang === "en" ? "Overview" : "Overview"}: ${aiExperimentsAgentSummary.overview[lang]}`,
    `- ${lang === "en" ? "2026 Works and Experiments" : "2026 Trabajos y Experimentos"}:`,
    ...aiExperiments2026[lang].map((line) => `  - ${line}`),
    `- ${lang === "en" ? "Page structure" : "Estructura de la página"}:`,
    ...aiExperimentsStructure[lang].map((line) => `  - ${line}`),
    `- ${lang === "en" ? "Stack" : "Stack"}:`,
    ...aiExperimentsAgentSummary.stack.map((section) => `  - ${localizeStackLabel(section.label, lang)}: ${section.items.join(", ")}`),
    `- ${lang === "en" ? "Highlights" : "Highlights"}:`,
    ...aiExperimentsAgentSummary.highlights.map((item) => `  - ${item[lang]}`),
    `- ${lang === "en" ? "2025 Work Examples" : "Ejemplos de trabajos 2025"}:`,
    ...aiExperimentsAgentSummary.workExamples2025.map(
      (example) => `  - ${example.title}: ${example.summary[lang]} ${example.pipeline[lang]} ${lang === "en" ? "Tools" : "Herramientas"}: ${example.tools.join(", ")}.`,
    ),
    `- ${lang === "en" ? "Vibe-coding Webapps" : "Webapps de vibe-coding"}:`,
    ...aiExperimentsAgentSummary.webapps.map((tool) => `  - \`${tool.route}\` - ${tool.title}. ${tool.summary[lang]}`),
    `- ${lang === "en" ? "2022-2024 Archive Highlights" : "Highlights del archivo 2022-2024"}:`,
    ...aiExperimentsAgentSummary.archiveHighlights.map((item) => `  - ${item.title}: ${item.summary[lang]}`),
    "",
    specialtiesHeading,
    ...specialtiesLocalized[lang].map((specialty) => `- ${specialty}`),
    "",
    timelineHeading,
    ...timelineEntries.map((entry) => `- ${entry.year} - ${localized(entry.title, lang)} - ${entry.role[lang]}. ${entry.description[lang]}`),
    `- ${lang === "en" ? "Timeline planets: each planet and its VIEW action link to a section; brands are listed by relationship" : "Planetas del timeline: cada planeta y su acción VER llevan a una sección; las marcas se listan por tipo de relación"}:`,
    ...buildTimelineBlockLines(lang).map((block) => `  - ${block.name} -> \`${block.href}\`. ${block.brands}.`),
    "",
    crawlHeading,
    ...crawlHintsLocalized[lang].map((hint) => `- ${hint}`),
    "",
    isEn ? "### FAQ" : "### Preguntas frecuentes",
    ...faqLocalized[lang].map((item) => `- **${item.q}** ${item.a}`),
    "",
    notesHeading,
    ...notesLocalized[lang].map((note) => `- ${note}`),
  ]

  return lines.join("\n")
}

function buildTextSection(lang: Lang) {
  const isEn = lang === "en"
  const summary =
    lang === "en"
      ? `${siteIdentity.name} is a Brand Strategist and Brand Marketing Leader based in Buenos Aires, with ${CAREER_YEARS}+ years of experience building, launching and scaling brands across entertainment, aviation, esports, fintech, healthtech and audiovisual production. He works at the intersection of brand strategy, cultural marketing and creative technology. The website functions as a portfolio, strategic profile and project archive.`
      : `${siteIdentity.name} es Brand Strategist y líder de marketing de marca, basado en Buenos Aires, con más de ${CAREER_YEARS} años construyendo, lanzando y escalando marcas en entretenimiento, aviación, esports, fintech, healthtech y producción audiovisual. Trabaja en el cruce entre estrategia de marca, marketing cultural y tecnología creativa. El sitio funciona como portfolio, perfil estratégico y archivo de proyectos.`

  const homeLines =
    lang === "en"
      ? [
          "CANONICAL HOME :: /",
          "HOME FRAME AREAS :: Artificial Intelligence :: Independent Consultant :: Air New Zealand :: The Walt Disney Company :: Agency Experience",
          "HERO COPY :: bilingual :: experience years update automatically from June 2, 2007",
        ]
      : [
          "HOME CANÓNICA :: /",
          "FRAMES DE HOME :: Inteligencia Artificial :: Independent Consultant :: Air New Zealand :: The Walt Disney Company :: Agency Experience",
          "TEXTO HERO :: bilingüe :: los años de trayectoria se actualizan automáticamente desde el 2 de junio de 2007",
        ]

  const lines = [
    isEn ? "ENGLISH" : "ESPAÑOL",
    "",
    `SITE :: ${siteIdentity.name}`,
    `HANDLE :: ${siteIdentity.role}`,
    `LOCATION :: ${siteIdentity.location}`,
    "",
    isEn ? "SUMMARY :" : "RESUMEN :",
    summary,
    "",
    "HOME :",
    ...homeLines.map((line) => `- ${line}`),
    "",
    isEn ? "ABOUT SNAPSHOT :" : "SNAPSHOT ABOUT :",
    ...aboutSnapshot[lang].map((line) => `- ${line}`),
    "",
    isEn ? "POSITIONING PILLARS :" : "PILARES DE POSICIONAMIENTO :",
    ...pillarsLocalized[lang].map((line) => `- ${line}`),
    "",
    isEn ? "TARGET ROLES :" : "ROLES OBJETIVO :",
    ...targetRolesLocalized[lang].map((line) => `- ${line}`),
    "",
    isEn ? "WHAT HE BRINGS TO A BRAND TEAM :" : "QUÉ APORTA A UN EQUIPO DE MARCA :",
    ...whatHeBringsLocalized[lang].map((line) => `- ${line}`),
    "",
    isEn ? "EDUCATION & LANGUAGES :" : "FORMACIÓN E IDIOMAS :",
    ...educationSnapshot[lang].map((line) => `- ${line}`),
    "",
    isEn ? "CAREER FACTS :" : "DATOS DE TRAYECTORIA :",
    ...careerFactsLocalized[lang].map((line) => `- ${line}`),
    "",
    isEn ? "PRIMARY ROUTES :" : "RUTAS PRINCIPALES :",
    ...buildNavigationLines(lang).map((item) => `- ${item.route} :: ${item.label} :: ${item.note}`),
    "",
    isEn ? "PROJECTS :" : "PROYECTOS :",
    ...buildProjectLines(lang).map((item) => `- ${item.route} :: ${item.year} :: ${item.title} :: ${item.summary}`),
    "",
    isEn ? "INDEPENDENT CONSULTANT SNAPSHOT :" : "SNAPSHOT INDEPENDENT CONSULTANT :",
    ...independentConsultantSnapshot[lang].map((line) => `- ${line}`),
    "",
    "AI_EXPERIMENTS :",
    `- ${isEn ? "ROUTE" : "RUTA"} :: ${aiExperimentsAgentSummary.route}`,
    `- OVERVIEW :: ${aiExperimentsAgentSummary.overview[lang]}`,
    ...aiExperiments2026[lang].map((line) => `- 2026 :: ${line}`),
    ...aiExperimentsStructure[lang].map((line) => `- ${lang === "en" ? "STRUCTURE" : "ESTRUCTURA"} :: ${line}`),
    ...aiExperimentsAgentSummary.stack.map((section) => `- STACK :: ${localizeStackLabel(section.label, lang)} :: ${section.items.join(", ")}`),
    ...aiExperimentsAgentSummary.highlights.map((item) => `- HIGHLIGHT :: ${item[lang]}`),
    ...aiExperimentsAgentSummary.workExamples2025.map(
      (example) => `- 2025_EXAMPLE :: ${example.title} :: ${example.summary[lang]} ${example.pipeline[lang]} :: ${isEn ? "TOOLS" : "HERRAMIENTAS"} ${example.tools.join(", ")}`,
    ),
    ...aiExperimentsAgentSummary.webapps.map((tool) => `- WEBAPP :: ${tool.route} :: ${tool.title} :: ${tool.summary[lang]}`),
    ...aiExperimentsAgentSummary.archiveHighlights.map((item) => `- ARCHIVE :: ${item.title} :: ${item.summary[lang]}`),
    "",
    isEn ? "SPECIALTIES :" : "ESPECIALIDADES :",
    ...specialtiesLocalized[lang].map((specialty) => `- ${specialty}`),
    "",
    isEn ? "TIMELINE :" : "TIMELINE :",
    ...timelineEntries.map((entry) => `- ${entry.year} :: ${localized(entry.title, lang)} :: ${entry.role[lang]} :: ${entry.description[lang]}`),
    ...buildTimelineBlockLines(lang).map((block) => `- ${lang === "en" ? "PLANET" : "PLANETA"} :: ${block.name} :: ${block.href} :: ${block.brands}`),
    "",
    isEn ? "CRAWL_HINTS :" : "CRAWL_HINTS :",
    ...crawlHintsLocalized[lang].map((hint) => `- ${hint}`),
    "",
    isEn ? "NOTES :" : "NOTAS :",
    ...faqLocalized[lang].map((item) => `- FAQ :: ${item.q} :: ${item.a}`),
    ...notesLocalized[lang].map((note) => `- ${note}`),
  ]

  return lines.join("\n")
}

export function buildAgentsMarkdown() {
  return [
    "# agents.md",
    "",
    "Bilingual file. English first, Spanish below.",
    "Archivo bilingüe. Primero en inglés, luego en español.",
    "",
    buildMarkdownSection("en"),
    "",
    "---",
    "",
    buildMarkdownSection("es"),
    "",
  ].join("\n")
}

export function buildAgentsText() {
  return [
    "AGENTS.TXT",
    "",
    "Bilingual file. English first, Spanish below.",
    "Archivo bilingüe. Primero en inglés, luego en español.",
    "",
    buildTextSection("en"),
    "",
    "----------------------------------------",
    "",
    buildTextSection("es"),
    "",
  ].join("\n")
}
