export type Lang = "it" | "en";

export const CONTACT = {
  email: "andreafalasca733@gmail.com",
  phone: "+39 388 454 4720",
  phoneHref: "tel:+393884547720",
  whatsapp: "https://wa.me/393884547720",
} as const;

export const SECTION_IDS = ["about", "approach", "services", "beyond", "contact"] as const;
export type SectionId = (typeof SECTION_IDS)[number];

const it = {
  meta: {
    title: "Andrea Falasca — Digital Designer",
    description:
      "Andrea Falasca, digital designer. Siti web, interfacce ed esperienze digitali progettate con cura per il dettaglio, tra design e sviluppo.",
    ogDescription: "Spazi digitali in cui ogni pixel ha un motivo per esistere. Portfolio di Andrea Falasca, digital designer.",
  },
  ui: {
    skip: "Vai al contenuto",
    openMenu: "Apri il menu",
    closeMenu: "Chiudi il menu",
    menu: "Menu",
    langLabel: "Cambia lingua",
    home: "Andrea Falasca — torna all'inizio",
    mainNav: "Navigazione principale",
    footerNav: "Navigazione a piè di pagina",
    backToTop: "Torna su",
    loading: "Caricamento",
  },
  nav: {
    about: "Chi sono",
    approach: "Approccio",
    services: "Cosa faccio",
    beyond: "Oltre il design",
    contact: "Contatti",
  },
  hero: {
    name: ["Andrea", "Falasca"],
    role: "Digital Designer",
    availability: "Aperto a nuove collaborazioni",
    statement: "Spazi digitali in cui ogni pixel ha un motivo per esistere.",
    sub: "Progetto interfacce, esperienze e siti web con un'ossessione gentile per i dettagli.",
    scroll: "Scorri per esplorare",
    cta: "Parliamone",
  },
  about: {
    label: "Chi sono",
    heading: "Chi sono",
    statement:
      "Mi piace capire come funzionano le cose, e poi immaginare come potrebbero funzionare *meglio*. Il digitale è il luogo in cui tecnologia e creatività smettono di essere due mondi separati.",
    p1: "Sono Andrea, digital designer e curioso di natura. Mi muovo tra design e sviluppo perché credo che chi disegna un'interfaccia debba capire come prende vita, e chi la costruisce debba trattarla con la cura di un oggetto di design.",
    p2: "Non ho una storia da recitare: preferisco che sia il lavoro a parlare. Parto da un'idea, la smonto, la rimonto, finché non è precisa. Poi passo ai dettagli, quelli che quasi nessuno nota ma che tutti, in qualche modo, sentono.",
    traits: ["Creativo", "Curioso", "Preciso", "Sperimentale"],
    traitsLabel: "In breve",
    cube: ["Design", "Codice", "Movimento", "Idee", "Dettaglio", "Gioco"],
    cubeLabel: "Cubo 3D decorativo con parole chiave: design, codice, movimento, idee, dettaglio, gioco",
  },
  approach: {
    label: "Il mio approccio",
    title: "Il mio *approccio*",
    intro: "Cinque convinzioni che guidano ogni progetto, dalla prima bozza all'ultima riga di codice.",
    items: [
      {
        title: "Ogni dettaglio conta",
        text: "Spaziature, ritmo, micro-animazioni: la qualità si decide in ciò che nessuno nota consapevolmente, ma che tutti percepiscono.",
      },
      {
        title: "Il design ha una funzione",
        text: "Niente decorazione fine a sé stessa. Ogni scelta estetica deve saper spiegare cosa fa e perché è lì.",
      },
      {
        title: "L'utente viene prima",
        text: "Un'interfaccia riuscita non richiede istruzioni. Disegno percorsi chiari, in cui nessuno si chiede cosa fare dopo.",
      },
      {
        title: "La tecnologia è uno strumento creativo",
        text: "Il codice non è solo implementazione: è un materiale con cui sperimentare e dare ritmo, movimento e carattere alle idee.",
      },
      {
        title: "Bello, intuitivo, funzionale",
        text: "Un buon sito deve essere tutte e tre le cose insieme. Se ne manca una, il lavoro non è finito.",
      },
    ],
  },
  services: {
    label: "Cosa faccio",
    title: "Cosa *faccio*",
    intro: "Cinque aree in cui mi muovo, con la stessa domanda sempre in testa: come posso renderlo migliore?",
    items: [
      {
        title: "Web Design",
        text: "Siti con una voce precisa: composizione, tipografia e ritmo pensati per raccontare, non solo per mostrare.",
      },
      {
        title: "UI/UX Design",
        text: "Interfacce chiare e percorsi naturali. Parto da come ragionano le persone, poi disegno ciò che le accompagna.",
      },
      {
        title: "Frontend Development",
        text: "Dare vita ai progetti nel browser: layout responsive, interazioni fluide e codice ordinato.",
      },
      {
        title: "Digital Experiences",
        text: "Andare oltre la pagina: movimento, interazione e dettagli che trasformano una visita in un'esperienza.",
      },
      {
        title: "Creative Design",
        text: "Identità, linguaggi visivi, esplorazioni grafiche. Lo spazio in cui le idee si mettono alla prova prima di diventare progetto.",
      },
    ],
  },
  work: {
    label: "Lavori veri",
    title: "Lavori *veri*",
    intro: "Niente mockup finti: progetti reali, online, che puoi aprire e guardare.",
    cases: [
      {
        name: "Nocilla",
        kind: "Sito per azienda agricola e bottega — Pisa",
        text: "Arance di Ribera DOP e dispensa siciliana a Pisa: storia della famiglia, varietà spiegate una a una e cassetta personalizzata che si ordina su WhatsApp, senza e-commerce complicato.",
        href: "https://nocilla.vercel.app",
        cta: "Guarda il sito",
        status: "Online",
      },
      {
        name: "Mattia Aron Greco",
        kind: "Portfolio videomaker e fotografo — in lavorazione",
        text: "Portfolio cinematografico per un videomaker freelance: video a tutto schermo, progetti per categoria e contatti diretti. Prima versione online, contenuti definitivi in arrivo con il cliente.",
        href: "https://mattia-aron-greco.vercel.app",
        cta: "Guarda l'anteprima",
        status: "In lavorazione",
      },
    ],
    pricingLabel: "Prezzi indicativi",
    pricingIntro: "Una proposta di partenza, da confermare insieme sul progetto concreto: il prezzo finale dipende da pagine, contenuti e funzioni.",
    plans: [
      { name: "Essenziale", price: "199 €", text: "Sito vetrina su misura, poche pagine, contatti e WhatsApp in evidenza." },
      { name: "Completo", price: "349 €", text: "Più pagine e sezioni, catalogo o listino, moduli e ottimizzazione per Google." },
      { name: "Su misura", price: "499 €", text: "Progetto più articolato: funzioni extra, animazioni e contenuti curati insieme." },
    ],
    maintenance: "Manutenzione e piccoli aggiornamenti: 15 €/mese, facoltativa.",
  },
  beyond: {
    label: "Oltre il design",
    title: "Oltre il *design*",
    intro: "Dietro ogni schermo c'è una persona. Ecco cosa mi tiene acceso quando non sto disegnando interfacce.",
    orbit: ["Curiosità", "Sperimentazione", "Apprendimento", "Tecnologia", "Creatività"],
    orbitLabel: "Anello decorativo con le parole: curiosità, sperimentazione, apprendimento, tecnologia, creatività",
    items: [
      {
        title: "Curiosità",
        text: "Smonto le cose per vedere come funzionano: app, siti, strumenti. «E se…?» è quasi sempre il mio punto di partenza.",
      },
      {
        title: "Sperimentazione",
        text: "Provo, sbaglio, riprovo. Le idee migliori nascono spesso da un esperimento che non doveva servire a niente.",
      },
      {
        title: "Apprendimento",
        text: "Non smetto di imparare. Ogni nuovo strumento o linguaggio allarga lo spazio di ciò che posso immaginare.",
      },
      {
        title: "Tecnologia",
        text: "Mi affascina ciò che la tecnologia rende possibile oggi, e ancora di più ciò che renderà possibile domani.",
      },
      {
        title: "Creatività",
        text: "Non la considero una competenza ma un modo di guardare le cose. Lo porto nel lavoro come in tutto il resto.",
      },
    ],
  },
  contact: {
    label: "Contatti",
    title: "*Parliamone.*",
    text: "Hai un'idea, una collaborazione in mente o un nuovo progetto da far nascere? Scrivimi: mi piace iniziare da una conversazione.",
    ctaWhatsapp: "Scrivimi su WhatsApp",
    ctaEmail: "Scrivimi una email",
    email: "Email",
    phone: "Telefono",
    whatsapp: "WhatsApp",
    whatsappValue: "Apri la chat",
    copy: "Copia",
    copyAria: "Copia l'indirizzo email negli appunti",
    copied: "Copiata!",
    copiedStatus: "Indirizzo email copiato negli appunti",
    copyFail: "Copia non riuscita",
    newTab: "(si apre in una nuova scheda)",
  },
  footer: {
    role: "Digital Designer",
    rights: "Tutti i diritti riservati.",
    built: "Disegnato e sviluppato con cura.",
    explore: "Esplora",
    reach: "Contatti",
  },
};

export type Content = typeof it;

const en: Content = {
  meta: {
    title: "Andrea Falasca — Digital Designer",
    description:
      "Andrea Falasca, digital designer. Websites, interfaces and digital experiences crafted with an eye for detail, between design and development.",
    ogDescription: "Digital spaces where every pixel has a reason to exist. Portfolio of Andrea Falasca, digital designer.",
  },
  ui: {
    skip: "Skip to content",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    menu: "Menu",
    langLabel: "Change language",
    home: "Andrea Falasca — back to top",
    mainNav: "Main navigation",
    footerNav: "Footer navigation",
    backToTop: "Back to top",
    loading: "Loading",
  },
  nav: {
    about: "About",
    approach: "Approach",
    services: "What I do",
    beyond: "Beyond design",
    contact: "Contact",
  },
  hero: {
    name: ["Andrea", "Falasca"],
    role: "Digital Designer",
    availability: "Open to new collaborations",
    statement: "Digital spaces where every pixel has a reason to exist.",
    sub: "I design interfaces, experiences and websites with a gentle obsession for detail.",
    scroll: "Scroll to explore",
    cta: "Let's talk",
  },
  about: {
    label: "About",
    heading: "About",
    statement:
      "I like understanding how things work, then imagining how they could work *better*. The digital realm is where technology and creativity stop being two separate worlds.",
    p1: "I'm Andrea, a digital designer and curious by nature. I move between design and development because I believe whoever draws an interface should understand how it comes to life, and whoever builds it should treat it with the care of a designed object.",
    p2: "I don't have a script to recite: I'd rather let the work speak. I start from an idea, take it apart and put it back together until it's precise. Then I move on to the details, the ones almost nobody notices but everyone, somehow, feels.",
    traits: ["Creative", "Curious", "Precise", "Experimental"],
    traitsLabel: "In short",
    cube: ["Design", "Code", "Motion", "Ideas", "Detail", "Play"],
    cubeLabel: "Decorative 3D cube with keywords: design, code, motion, ideas, detail, play",
  },
  approach: {
    label: "My approach",
    title: "My *approach*",
    intro: "Five beliefs that guide every project, from the first sketch to the last line of code.",
    items: [
      {
        title: "Every detail counts",
        text: "Spacing, rhythm, micro-animations: quality is decided in what nobody consciously notices, but everyone perceives.",
      },
      {
        title: "Design has a function",
        text: "No decoration for its own sake. Every aesthetic choice must be able to explain what it does and why it's there.",
      },
      {
        title: "Users come first",
        text: "A successful interface needs no instructions. I design clear paths where nobody wonders what to do next.",
      },
      {
        title: "Technology is a creative tool",
        text: "Code isn't just implementation: it's a material to experiment with, to give ideas rhythm, motion and character.",
      },
      {
        title: "Beautiful, intuitive, functional",
        text: "A good website has to be all three at once. If one is missing, the work isn't done.",
      },
    ],
  },
  services: {
    label: "What I do",
    title: "What I *do*",
    intro: "Five areas I move in, always with the same question in mind: how can I make it better?",
    items: [
      {
        title: "Web Design",
        text: "Websites with a distinct voice: composition, typography and rhythm designed to tell a story, not just to show.",
      },
      {
        title: "UI/UX Design",
        text: "Clear interfaces and natural flows. I start from how people think, then design what guides them.",
      },
      {
        title: "Frontend Development",
        text: "Bringing designs to life in the browser: responsive layouts, fluid interactions and tidy code.",
      },
      {
        title: "Digital Experiences",
        text: "Going beyond the page: motion, interaction and details that turn a visit into an experience.",
      },
      {
        title: "Creative Design",
        text: "Identity, visual languages, graphic explorations. The space where ideas are put to the test before they become a project.",
      },
    ],
  },
  work: {
    label: "Real work",
    title: "Real *work*",
    intro: "No fake mockups: real projects, online, that you can open and look at.",
    cases: [
      {
        name: "Nocilla",
        kind: "Website for a farm and shop — Pisa",
        text: "Ribera DOP oranges and a Sicilian pantry in Pisa: the family story, each variety explained one by one, and a custom crate ordered over WhatsApp, no complicated e-commerce.",
        href: "https://nocilla.vercel.app",
        cta: "Visit the site",
        status: "Online",
      },
      {
        name: "Mattia Aron Greco",
        kind: "Videomaker and photographer portfolio — in progress",
        text: "A cinematic portfolio for a freelance videomaker: full-screen video, projects by category and direct contact. First version online, final content coming with the client.",
        href: "https://mattia-aron-greco.vercel.app",
        cta: "See the preview",
        status: "In progress",
      },
    ],
    pricingLabel: "Indicative pricing",
    pricingIntro: "A starting proposal, to confirm together on the actual project: the final price depends on pages, content and features.",
    plans: [
      { name: "Essential", price: "€199", text: "A bespoke showcase site, a few pages, contact and WhatsApp up front." },
      { name: "Complete", price: "€349", text: "More pages and sections, catalogue or price list, forms and Google optimisation." },
      { name: "Bespoke", price: "€499", text: "A larger project: extra features, animation and content shaped together." },
    ],
    maintenance: "Maintenance and small updates: €15/month, optional.",
  },
  beyond: {
    label: "Beyond design",
    title: "Beyond *design*",
    intro: "Behind every screen there's a person. Here's what keeps me going when I'm not designing interfaces.",
    orbit: ["Curiosity", "Experimentation", "Learning", "Technology", "Creativity"],
    orbitLabel: "Decorative ring with the words: curiosity, experimentation, learning, technology, creativity",
    items: [
      {
        title: "Curiosity",
        text: "I take things apart to see how they work: apps, sites, tools. “What if…?” is almost always my starting point.",
      },
      {
        title: "Experimentation",
        text: "I try, I fail, I try again. The best ideas often come from an experiment that wasn't supposed to be useful.",
      },
      {
        title: "Learning",
        text: "I never stop learning. Every new tool or language widens the space of what I can imagine.",
      },
      {
        title: "Technology",
        text: "I'm fascinated by what technology makes possible today, and even more by what it will make possible tomorrow.",
      },
      {
        title: "Creativity",
        text: "I don't see it as a skill but as a way of looking at things. I bring it to my work as much as to everything else.",
      },
    ],
  },
  contact: {
    label: "Contact",
    title: "*Let's talk.*",
    text: "Have an idea, a collaboration in mind or a new project to bring to life? Get in touch: I like to start with a conversation.",
    ctaWhatsapp: "Message me on WhatsApp",
    ctaEmail: "Send me an email",
    email: "Email",
    phone: "Phone",
    whatsapp: "WhatsApp",
    whatsappValue: "Open the chat",
    copy: "Copy",
    copyAria: "Copy the email address to the clipboard",
    copied: "Copied!",
    copiedStatus: "Email address copied to the clipboard",
    copyFail: "Copy failed",
    newTab: "(opens in a new tab)",
  },
  footer: {
    role: "Digital Designer",
    rights: "All rights reserved.",
    built: "Designed and built with care.",
    explore: "Explore",
    reach: "Get in touch",
  },
};

export const content: Record<Lang, Content> = { it, en };
