// SEO text and the one section that is unique to each service page.
// The guidance here is general; the exact scope is always agreed in the written estimate.
export const serviceExtras = {
  construction: {
    h1: <>House and building <em>construction</em> in Delhi</>,
    seoTitle: "House Construction in Delhi | RDS Buildtech",
    description: "House, builder floor and commercial construction in Delhi, turnkey or to your architect’s drawings. Written estimate after a site visit.",
    guide: "compare-construction-quotes",
    unique: {
      label: "Ways to build",
      title: <>Three ways to run <em>your project.</em></>,
      text: "The main difference is who arranges what. This is how the work is usually split; your estimate sets out the exact scope.",
      head: ["", "Turnkey", "Your architect’s drawings", "Labour only"],
      rows: [
        ["Drawings and design", "Builder arranges", "Your architect", "You arrange"],
        ["Materials", "Builder buys to an agreed list", "Agreed in the estimate", "You buy"],
        ["Labour and supervision", "Builder", "Builder", "Builder supplies labour"],
        ["Finishing and interiors", "Included as agreed", "Optional", "Usually separate"],
        ["Suits you if", "You want one contract", "Your design is ready", "You can manage the site"],
      ],
    },
  },
  "interior-design": {
    h1: <>Interior design for Delhi <em>homes and offices</em></>,
    seoTitle: "Interior Design in Delhi for Homes & Offices | RDS Buildtech",
    description: "Interior design and execution for Delhi homes and offices: space planning, modular kitchens, wardrobes, ceilings and flooring, handled by one team.",
    unique: {
      label: "Room by room",
      title: <>What to decide <em>in each room.</em></>,
      text: "Settling these early avoids breaking finished walls later, because wiring and plumbing are hidden first.",
      head: ["Room", "Decide first", "Fix before walls are closed"],
      rows: [
        ["Kitchen", "Layout, counter height, storage", "Sink, chimney, gas and appliance points"],
        ["Bedrooms", "Bed position, wardrobe size", "Switches, lights and AC points"],
        ["Living room", "Seating plan, TV wall", "TV, internet and lighting points"],
        ["Bathrooms", "Wet and dry areas, tiles", "Plumbing lines, geyser point, waterproofing"],
        ["Office", "Number of desks, meeting space", "Data, power and air-conditioning"],
      ],
    },
  },
  renovation: {
    h1: <>Home and office <em>renovation</em> in Delhi</>,
    seoTitle: "Home Renovation Contractor in Delhi | RDS Buildtech",
    description: "Home and office renovation in Delhi: kitchens, bathrooms, waterproofing and structural repairs. We check the structure first, then plan the work.",
    unique: {
      label: "Find the cause",
      title: <>What the problem <em>may be telling you.</em></>,
      text: "Covering a problem rarely fixes it. These are common signs and what is worth checking before any finishing work.",
      head: ["What you see", "What to check", "Work it may need"],
      rows: [
        ["Damp patches on walls", "Pipes, outside walls, bathrooms nearby", "Leak repair, waterproofing, re-plastering"],
        ["Ceiling leaks", "Terrace or the bathroom above", "Waterproofing and slope correction"],
        ["Cracks in walls", "Whether they are in plaster or structure", "Surface repair, or an engineer’s assessment"],
        ["Exposed or rusted steel", "Condition of the slab, beam or column", "Structural repair before any finishing"],
        ["Tripping switches", "Age and load of the wiring", "Rewiring and a new distribution board"],
      ],
    },
  },
  "grey-structure": {
    h1: <><em>Grey structure</em> construction in Delhi</>,
    seoTitle: "Grey Structure Construction in Delhi | RDS Buildtech",
    description: "Grey structure construction in Delhi: foundation, RCC frame, slabs, brickwork and staircases. Build the shell only or continue through finishing.",
    guide: "what-grey-structure-includes",
    unique: {
      label: "Scope",
      title: <>What’s usually in, <em>and what isn’t.</em></>,
      text: "Contractors define grey structure differently, so compare the scope before you compare the price. Yours is listed in the written estimate.",
      head: ["Stage", "Usually included", "Usually separate"],
      rows: [
        ["Ground work", "Excavation and foundation", "Demolition, soil testing"],
        ["Frame", "Columns, beams, slabs", "Structural drawings"],
        ["Walls", "Brickwork and masonry", "Tiles, paint, cladding"],
        ["Services", "Confirm in the estimate", "Wiring, plumbing, fittings"],
        ["Openings", "Door and window openings", "Doors, windows, grilles"],
      ],
    },
  },
  collaboration: {
    h1: <>Builder–landowner <em>collaboration</em> in Delhi</>,
    seoTitle: "Builder Collaboration in Delhi | RDS Buildtech",
    description: "Own a plot or old house in Delhi? See how builder-landowner collaboration works, who does what, and what to agree in writing before work begins.",
    guide: "builder-collaboration-checklist",
    unique: {
      label: "Points to agree",
      title: <>Settle these <em>before you sign.</em></>,
      text: "Every collaboration is different. These are the points to discuss and put in writing, with your own lawyer checking the agreement.",
      head: ["Point", "What to settle"],
      rows: [
        ["Floor share", "Which floors, parking and terrace rights each side receives"],
        ["Construction cost", "What the builder pays for, and any item that is not covered"],
        ["Approvals", "Who applies, who pays the fees and what happens if they are delayed"],
        ["Rent and deposit", "Whether either applies, how much and when it is paid"],
        ["Specifications", "Materials, brands and fittings for the owner’s floors"],
        ["Timeline", "Start date, handover date and what applies if work runs late"],
      ],
      note: "Illustration only, not an RDS offer: in a four-floor building, the owner might keep two floors and the builder two. The real split depends on the plot, its location and the agreed terms.",
    },
  },
};
