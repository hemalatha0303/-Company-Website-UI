export type Service = {
  slug: string;
  index: string;
  title: string;
  summary: string;
  lead: string;
  image: string;
  imageAlt: string;
  covers: string[];
  suitedTo: string[];
  bring: string[];
};

export const services: Service[] = [
  {
    slug: "pre-engineered-buildings",
    index: "01",
    title: "Pre-engineered buildings",
    summary:
      "PEB frames, secondary steel, and cladding for warehouses, workshops, and small factories.",
    lead: "A pre-engineered building is a steel frame sized for a clear span, an eave height, and the loads the shed has to carry. We take that scope from drawing through fabrication and erection, including roof and wall cladding when it is part of the same order.",
    image: "/images/interior-steel.jpg",
    imageAlt: "Steel building frame inside a large industrial hall",
    covers: [
      "Primary frames, rafters, columns, and bracing",
      "Purlins, girts, and other secondary members",
      "Roof and wall cladding systems",
      "Mezzanines, canopies, and lean-tos",
      "Openings for shutters, doors, and ventilation",
    ],
    suitedTo: [
      "Warehouses and godowns",
      "Workshops and fabrication sheds",
      "Small factories and packing halls",
      "Covered yards that need a clear span",
    ],
    bring: [
      "Preferred span, length, and eave height",
      "Whether a crane or mezzanine is required",
      "Site location and a drawing, if one exists",
    ],
  },
  {
    slug: "structural-steel",
    index: "02",
    title: "Structural steel fabrication",
    summary:
      "Columns, beams, trusses, platforms, and other steel fabricated to an approved drawing.",
    lead: "Structural steel is the core of the firm. We fabricate members for buildings and industrial frames and erect them on site. A quote needs the drawing, or at least the span, the load, and the finish the steel has to meet.",
    image: "/images/welding.jpg",
    imageAlt: "Welder working on a steel fabrication",
    covers: [
      "Columns, beams, and built-up sections",
      "Roof trusses and bracing",
      "Platforms, stair steel, and handrails",
      "Connection fabrication to an approved drawing",
      "Erection of the fabricated steel",
    ],
    suitedTo: [
      "Industrial frames and building extensions",
      "Equipment support steel",
      "Replacement or added members in an existing shed",
    ],
    bring: [
      "Fabrication drawings, or a marked-up sketch",
      "Steel grade and paint or galvanising requirement, if specified",
      "Site access for delivery and lifting",
    ],
  },
  {
    slug: "industrial-sheds-and-gates",
    index: "03",
    title: "Industrial sheds and gates",
    summary:
      "Storage sheds, covered yards, steel gates, and compound entries.",
    lead: "Sheds and gates are the jobs Hyderabad clients most often call about. A shed can be a full PEB or a simpler covered frame. Gates and compound steel are usually a smaller fabrication, quoted on size, leaf type, and how the gate is hung.",
    image: "/images/warehouse.jpg",
    imageAlt: "Interior of a large warehouse with racking and a high roof",
    covers: [
      "Industrial and storage sheds",
      "Lean-to roofs and covered parking or yards",
      "Steel gates and compound entries",
      "Frames for shutters where they form part of the shed",
    ],
    suitedTo: [
      "Factory compounds",
      "Godowns and site yards",
      "Commercial plots that need a covered store and a proper gate",
    ],
    bring: [
      "Plot or bay size",
      "Gate width and whether it is sliding or swinging",
      "A photo of the existing compound, if this is an addition",
    ],
  },
  {
    slug: "civil-construction",
    index: "04",
    title: "Civil construction",
    summary:
      "Foundations, plinths, floors, and other civil work that belongs with the steel.",
    lead: "A steel frame is only as good as the civil work it sits on. Where the order includes it, we take foundations, plinths, flooring, and related civil items with the same job, so the frame and the concrete are not split across two contractors who have never met.",
    image: "/images/site-build.jpg",
    imageAlt: "Construction crew at work on a building site",
    covers: [
      "Foundations and pedestals for steel columns",
      "Plinth beams and grade slabs",
      "Drains and hardstanding tied to the building",
      "Smaller civil packages on the same site",
    ],
    suitedTo: [
      "New sheds that need footings and a floor",
      "Sites where one firm should hold both steel and civil",
    ],
    bring: [
      "Soil or foundation notes, if a designer has already issued them",
      "Finished floor level you need to match",
      "Access for excavation and concrete",
    ],
  },
  {
    slug: "residential-and-commercial",
    index: "05",
    title: "Residential and commercial buildings",
    summary:
      "Building works for homes and commercial premises, including structural steel where the scheme needs it.",
    lead: "Alongside fabrication, the firm takes residential and commercial building works. That includes new construction and extensions where steel is part of the structure. Scope, drawings, and approvals stay with the owner; we build what is agreed in the estimate.",
    image: "/images/house.jpg",
    imageAlt: "Front of a modern house with a clean facade",
    covers: [
      "New residential construction",
      "Commercial building works",
      "Extensions and structural alterations",
      "Steel members inside a concrete building, where specified",
    ],
    suitedTo: [
      "House builders who want the structure and finish coordinated",
      "Commercial premises in and around Hyderabad",
    ],
    bring: [
      "Architect or structural drawing, if already prepared",
      "Plot location and built-up area",
      "The stage the approvals are at",
    ],
  },
  {
    slug: "architecture-and-landscaping",
    index: "06",
    title: "Architecture and landscaping",
    summary:
      "Layout, elevation, and site landscaping coordinated with the building we construct.",
    lead: "For projects we build, we also support layout and elevation decisions and the hardscape around the building: compound levels, entries, and basic landscaping. This sits with the construction contract. It is not a separate design-only studio.",
    image: "/images/facade.jpg",
    imageAlt: "Exterior of a contemporary building with a strong geometric facade",
    covers: [
      "Planning the plan and elevation with the structure",
      "Compound, entry, and level differences",
      "Hardscape and basic site landscaping",
      "Coordination so the gate, shed, and building read as one site",
    ],
    suitedTo: [
      "Owners starting from a plot and a use, not a finished drawing set",
      "Sites where the shed, gate, and frontage should be designed together",
    ],
    bring: [
      "Plot dimensions and the way you want to use the site",
      "Photos of neighbouring buildings and the access road",
      "Any municipal conditions you already know about",
    ],
  },
];

export function getService(slug: string) {
  return services.find((service) => service.slug === slug);
}
