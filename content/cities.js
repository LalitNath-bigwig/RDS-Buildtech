// The cities with a landing page, and the copy of the Noida and Gurgaon pages.
// Delhi is the home page; its copy is in home.js.
// DRAFT COPY: written to match the home page, not supplied by the client. Have it approved before launch.
// Do not add a local office, project or figure here unless it is real.

export const cities = [
  { name: "Delhi", href: "/" },
  { name: "Noida", href: "/construction-company-in-noida/" },
  { name: "Gurgaon", href: "/construction-company-in-gurgaon/" },
];

export const noida = {
  city: "Noida",
  meta: {
    title: "Construction Company in Noida | RDS Buildtech",
    description:
      "House construction, grey structure, interiors, renovation and collaboration in Noida by RDS Buildtech, builders since 2005. Request a site visit.",
  },
  hero: {
    eyebrow: "Construction Company in Noida",
    title: ["RDS Buildtech: Homes and Workplaces in Noida,", "Built by One Team"],
    text: "We build, renovate and fit out homes and commercial spaces in Noida. Whether you hold a plot in a sector or run a business from an older building, one team stays with you from the first site visit to handover.",
  },
  heroCta: ["Have a plot or property in Noida?", "Let’s plan the work together."],
  expertise: {
    title: ["What we do", "in Noida"],
    text: "Hire us for one stage of work or hand us the whole project. Each service starts with a visit to your site in Noida.",
    services: {
      collaboration:
        "You bring the land and we take on the construction. In Noida, what can be shared or transferred depends on your lease and the Authority’s rules, so we look at the papers with you first. Terms are then agreed in writing, for your legal advisor to review.",
      construction:
        "Independent houses and commercial buildings, from excavation to finishing. You get a defined scope and a stage-wise schedule before work begins.",
      "interior-design":
        "Layouts, kitchens, wardrobes, ceilings and lighting for flats, houses and offices. You approve the design and materials before we start.",
      renovation:
        "Kitchens, bathrooms, flooring, plumbing and wiring brought up to date. We look for seepage and structural problems first, then plan the finishes.",
      "grey-structure":
        "Foundation, columns, beams, slabs and brickwork built to your approved drawings, with reinforcement checked before every pour.",
    },
  },
  local: {
    title: ["Before you build", "in Noida"],
    text: "Noida has its own authority and its own paperwork. These are the points we go through with you before work is planned.",
    img: "/images/area-noida.jpg",
    alt: "Lit buildings in Noida at night",
    items: [
      { title: "Lease and plot papers", text: "Many plots in Noida are leasehold. Keep your lease deed and any transfer papers ready, as they set out how the plot can be used." },
      { title: "Building plan approval", text: "Plans in Noida go to the Noida Authority. Greater Noida has a separate authority, so tell us which one your plot falls under." },
      { title: "Work inside a flat", text: "Housing societies often set working hours and rules for lifts and debris. Share them early so the schedule allows for them." },
      { title: "Pollution restrictions", text: "Construction across Delhi NCR can be paused when air quality is poor. We discuss how this could affect your dates." },
    ],
  },
  projectsCta: {
    title: ["Planning something in Noida?", "Let us see the site"],
    text: "Send us your sector, plot size and what you have in mind. We will help you understand the next steps.",
  },
  about: {
    title: ["Why work with", "RDS Buildtech"],
    text: [
      "RDS Buildtech has been building since 2005. Our office is in Shastri Nagar, Delhi, and we take on projects in Noida.",
      "Before we quote, we visit the site, ask how you plan to use the space and explain what your budget can achieve. The materials are written into the proposal, so you can compare it with others on equal terms.",
    ],
    whyTitle: "What you can expect on a Noida project",
  },
  faq: {
    title: ["Building in Noida:", "your questions"],
    items: [
      { q: "Do you have an office in Noida?", a: "Our office is in Shastri Nagar, Delhi. For projects in Noida we meet you at your site." },
      { q: "Do you work in Greater Noida too?", a: "Call us with your sector or location and we will confirm. Greater Noida has a separate authority, so the approvals are different." },
      { q: "How much does it cost to build a house in Noida?", a: "It depends on the plot size, number of floors, structural design, materials and finish level. We visit the site first, then give you a written estimate." },
      { q: "Can you renovate a flat in a housing society?", a: "Yes. Share the society’s rules on working hours, lifts and debris when you ask for a quote, so we can plan around them." },
      { q: "Can I hire you only for the grey structure?", a: "Yes. We can build only the structure, or continue through finishing and interiors." },
    ],
  },
  start: {
    title: ["Start your project", "in Noida"],
    text: "Tell us about your plot, house, flat or office in Noida and what you want to build or change. Our team will get in touch to discuss it and arrange a site visit.",
  },
};

export const gurgaon = {
  city: "Gurgaon",
  meta: {
    title: "Construction Company in Gurgaon (Gurugram) | RDS Buildtech",
    description:
      "Builder floors, houses, grey structure, interiors and renovation in Gurgaon by RDS Buildtech, builders since 2005. Request a site visit.",
  },
  hero: {
    eyebrow: "Construction Company in Gurgaon (Gurugram)",
    title: ["RDS Buildtech: Houses, Floors and Offices in Gurgaon,", "Planned Properly"],
    text: "From a new house on your plot to an office that needs a better layout, we handle construction, interiors and renovation in Gurgaon. You deal with one accountable team and see the scope in writing before work begins.",
  },
  heroCta: ["Building or renovating in Gurgaon?", "Talk to us about your site."],
  expertise: {
    title: ["Our services", "in Gurgaon"],
    text: "Plot owners, families and businesses in Gurgaon can hire us for a single stage or for the complete job, structure to finishing.",
    services: {
      collaboration:
        "Own a plot or an old house in Gurgaon? You contribute the land, we fund and complete the construction, and the floors are shared. Shares, timelines and any cash component are agreed in writing, so you can take legal advice before you decide.",
      construction:
        "Independent houses, builder floors and commercial buildings. Structure, services and finishing follow one schedule, with payments tied to stages.",
      "interior-design":
        "Interiors for apartments, builder floors and offices, planned around storage, light and daily use. You see materials before anything is ordered.",
      renovation:
        "A new layout, kitchen or bathroom for an older home, or a refresh for a working office. We inspect the property before suggesting changes.",
      "grey-structure":
        "The complete structural shell, from excavation to brickwork, built to the engineer’s drawings and supervised at every stage.",
    },
  },
  local: {
    title: ["Before you build", "in Gurgaon"],
    text: "Rules and site conditions change from one part of Gurgaon to another. We settle these points with you at the start.",
    img: "/images/area-gurgaon.jpg",
    alt: "Glass office towers in Gurgaon",
    items: [
      { title: "Which body approves the plan", text: "It depends on whether your plot is in an HSVP sector, a licensed colony or a municipal area. Your plot papers will show this." },
      { title: "Floors and stilt parking", text: "The number of floors allowed depends on your plot and the policy in force. Have this confirmed before the design is final." },
      { title: "Basements and drainage", text: "Parts of the city get waterlogged in the monsoon. Plinth level, waterproofing and drainage need a decision before excavation." },
      { title: "Office fit-outs", text: "Office buildings often have their own rules for working hours and approvals. Send us the fit-out guidelines with your brief." },
    ],
  },
  projectsCta: {
    title: ["Have a site in Gurgaon?", "Let us take a look"],
    text: "Share your sector or colony, plot size and requirements. We will tell you what we need to prepare an estimate.",
  },
  about: {
    title: ["The team behind", "your project"],
    text: [
      "RDS Buildtech works on homes and commercial spaces in Gurgaon from its office in Shastri Nagar, Delhi. The company was established in 2005.",
      "We start with your site and your budget, then put the scope, materials and stages in writing. While we build, you hear about progress and any change in cost before the work moves ahead.",
    ],
    whyTitle: "How we work on Gurgaon projects",
  },
  faq: {
    title: ["Building in Gurgaon:", "your questions"],
    items: [
      { q: "Do you have an office in Gurgaon?", a: "Our office is in Shastri Nagar, Delhi. For projects in Gurgaon we meet you at your site." },
      { q: "Do you build builder floors in Gurgaon?", a: "Yes. We build them for plot owners, and we also discuss collaboration, where the finished floors are shared on written terms." },
      { q: "How many floors can I build on my plot?", a: "That depends on the plot, its location and the policy in force. Your architect or the approving authority should confirm it before the design is final." },
      { q: "How long does a house take to build?", a: "It depends on the size, approvals, design changes, weather and pollution restrictions. We share a stage-wise schedule before work starts." },
      { q: "Do you take on office interiors?", a: "Yes. We plan the layout and materials with you, then carry out the work. Tell us early if your office must stay open." },
    ],
  },
  start: {
    title: ["Tell us about", "your Gurgaon project"],
    text: "Share where the property is, what stands there today and what you want to build. We will call you to discuss it and arrange a site visit.",
  },
};
