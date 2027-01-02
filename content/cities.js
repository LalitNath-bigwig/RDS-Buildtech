// The cities with a landing page, and the copy of the Gurgaon page.
// Delhi is the home page; its copy is in home.js. Noida’s copy is in its page file.
// DRAFT COPY (Gurgaon): written to match the home page, not supplied by the client. Have it approved before launch.
// Do not add a local office, project or figure here unless it is real.

export const cities = [
  { name: "Delhi", href: "/" },
  { name: "Noida", href: "/construction-company-in-noida/" },
  { name: "Gurgaon", href: "/construction-company-in-gurgaon/" },
];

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
