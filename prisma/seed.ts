import {
  Department,
  Furnishing,
  Intent,
  PriceQualifier,
  PrismaClient,
  PropertyStatus,
  PropertyType,
  RentPeriod,
  UserRole,
} from "@prisma/client";

const db = new PrismaClient();

const photo = (id: string, alt: string, sortOrder = 0) => ({
  url: `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1600&q=80`,
  alt,
  sortOrder,
  isFloorplan: false,
  isEpc: false,
});

const feature = (text: string, sortOrder: number) => ({ text, sortOrder });

async function main() {
  await db.propertyFeature.deleteMany();
  await db.propertyImage.deleteMany();
  await db.enquiry.deleteMany();
  await db.property.deleteMany();
  await db.teamMember.deleteMany();
  await db.vacancy.deleteMany();
  await db.testimonial.deleteMany();
  await db.area.deleteMany();
  await db.user.deleteMany();
  await db.office.deleteMany();

  const north = await db.office.create({
    data: {
      slug: "north-leeds",
      name: "Henosis North Leeds",
      addressLine1: "48 Chapel Lane",
      city: "Leeds",
      postcode: "LS7 3AA",
      phone: "0113 496 0101",
      email: "north@henosis.example",
      hours: "Mon–Fri 09:00–17:30, Sat 09:00–15:00, Sun by appointment",
      sortOrder: 1,
    },
  });

  const east = await db.office.create({
    data: {
      slug: "east-leeds",
      name: "Henosis East Leeds",
      addressLine1: "9 Austhorpe Road",
      city: "Leeds",
      postcode: "LS15 8AA",
      phone: "0113 496 0102",
      email: "east@henosis.example",
      hours: "Mon–Fri 09:00–17:30, Sat 09:00–15:00, Sun by appointment",
      sortOrder: 2,
    },
  });

  const west = await db.office.create({
    data: {
      slug: "west-leeds",
      name: "Henosis West Leeds",
      addressLine1: "22 Kirkstall Lane",
      city: "Leeds",
      postcode: "LS6 3AA",
      phone: "0113 496 0103",
      email: "west@henosis.example",
      hours: "Mon–Fri 09:00–17:30, Sat 09:00–15:00, Sun by appointment",
      sortOrder: 3,
    },
  });

  await db.teamMember.createMany({
    data: [
      {
        name: "Amira Khan",
        role: "Sales director",
        bio: "Amira leads residential sales from the North Leeds office and handles the exclusive collection.",
        email: "amira.khan@henosis.example",
        phone: "0113 496 0101",
        sortOrder: 1,
        officeId: north.id,
      },
      {
        name: "Owen Blake",
        role: "Lettings manager",
        bio: "Owen looks after landlord instructions and managed tenancies across East Leeds.",
        email: "owen.blake@henosis.example",
        phone: "0113 496 0102",
        sortOrder: 2,
        officeId: east.id,
      },
      {
        name: "Priya Shah",
        role: "Commercial agent",
        bio: "Priya advises on shops, offices, and mixed-use buildings for sale and to let.",
        email: "priya.shah@henosis.example",
        phone: "0113 496 0103",
        sortOrder: 3,
        officeId: west.id,
      },
    ],
  });

  await db.vacancy.create({
    data: {
      title: "Lettings negotiator",
      location: "North Leeds",
      description:
        "A full-time role covering viewings, applicant follow-up, and landlord updates. Send a CV to careers@henosis.example.",
      active: true,
    },
  });

  await db.testimonial.createMany({
    data: [
      {
        quote:
          "Henosis kept us informed from the first viewing through to exchange. The sale of our terrace was straightforward.",
        author: "Helen Ward",
        role: "Seller, Headingley",
      },
      {
        quote:
          "We let a flat through the East Leeds office and the check-in inventory was ready the same week the tenant moved in.",
        author: "Daniel Okonkwo",
        role: "Landlord",
      },
    ],
  });

  await db.area.createMany({
    data: [
      {
        slug: "chapel-allerton",
        title: "Chapel Allerton",
        summary:
          "A north Leeds suburb with independent shops, cafes, and a mix of terraces and larger family houses.",
        body: "Chapel Allerton sits about three miles north of the city centre. Harrogate Road is the main shopping street, and the side streets hold Victorian and 1930s houses as well as newer flats.",
      },
      {
        slug: "roundhay",
        title: "Roundhay",
        summary:
          "Leafy streets beside Roundhay Park, with detached houses, semis, and a village parade of shops.",
        body: "Roundhay is known for the park, lake, and larger family homes. Oakwood and Street Lane are the usual search areas for buyers who want to be close to both the park and the ring road.",
      },
      {
        slug: "headingley",
        title: "Headingley",
        summary:
          "A west Leeds neighbourhood with terraces, student lets, and family houses near the cricket ground.",
        body: "Headingley and Kirkstall mix rental flats with owner-occupied terraces. Otley Road connects the suburb to the city centre and to the universities.",
      },
      {
        slug: "leeds-city-centre",
        title: "Leeds city centre",
        summary:
          "Apartments, offices, and retail units across the civic, shopping, and financial quarters.",
        body: "City-centre stock is mostly apartments to let and commercial space. Buyers looking for a house usually search the inner suburbs instead.",
      },
      {
        slug: "alwoodley",
        title: "Alwoodley",
        summary:
          "A north Leeds residential area of detached houses, bungalows, and a few development plots.",
        body: "Alwoodley is a frequent search for buyers who want gardens and garage space while staying inside the Leeds ring.",
      },
      {
        slug: "shadwell",
        title: "Shadwell",
        summary:
          "A village on the north-east edge of Leeds, with character houses and a short drive to Roundhay.",
        body: "Shadwell listings tend to be detached homes and the occasional period property. The village sits between the A58 and the A6120.",
      },
    ],
  });

  await db.user.create({
    data: {
      email: "admin@henosis.example",
      name: "Henosis admin",
      role: UserRole.ADMIN,
      passwordHash: "not-set",
    },
  });

  const listings = [
    {
      slug: "oakmere-drive-alwoodley",
      department: Department.SALE,
      intent: Intent.SALE,
      status: PropertyStatus.AVAILABLE,
      exclusive: true,
      featured: true,
      propertyType: PropertyType.HOUSE,
      style: "Detached House",
      street: "Oakmere Drive",
      area: "Alwoodley",
      city: "Leeds",
      postcode: "LS17 5AA",
      bedrooms: 5,
      bathrooms: 3,
      receptions: 3,
      pricePence: 115_000_000,
      priceQualifier: PriceQualifier.ASKING,
      summary:
        "A detached family house on a quiet Alwoodley cul-de-sac, with a south-facing garden and a double garage.",
      description:
        "Henosis are instructed on this five-bedroom detached house on Oakmere Drive. The ground floor has a hall, two reception rooms, and a kitchen that opens to the garden. Upstairs there are five bedrooms, including a principal suite, and a family bathroom. The driveway takes two cars in front of the garage. Council tax band G. EPC C.",
      councilTaxBand: "G",
      epcRating: "C",
      latitude: 53.854,
      longitude: -1.538,
      publishedAt: new Date("2026-11-28T09:00:00Z"),
      officeId: north.id,
      images: [
        photo("photo-1600596542815-ffad4c1539a9", "Front of a detached house"),
        photo("photo-1600585154340-be6161a56a0c", "Living room", 1),
      ],
      features: [
        "Five bedrooms",
        "Three reception rooms",
        "South-facing garden",
        "Double garage",
        "EPC C",
      ].map(feature),
    },
    {
      slug: "maple-crescent-roundhay",
      department: Department.SALE,
      intent: Intent.SALE,
      status: PropertyStatus.AVAILABLE,
      exclusive: false,
      featured: true,
      propertyType: PropertyType.HOUSE,
      style: "Semi-Detached House",
      street: "Maple Crescent",
      area: "Roundhay",
      city: "Leeds",
      postcode: "LS8 2BB",
      bedrooms: 4,
      bathrooms: 2,
      receptions: 2,
      pricePence: 67_500_000,
      priceQualifier: PriceQualifier.OIRO,
      summary:
        "A four-bedroom semi close to Roundhay Park, offered in the region of the asking price.",
      description:
        "Maple Crescent is a short walk from Roundhay Park. This semi has a bay-fronted sitting room, a dining kitchen, and a utility. Four bedrooms sit on the first floor, with a modern bathroom and a separate shower room. The rear garden is lawned and the drive holds one car. Council tax band E.",
      councilTaxBand: "E",
      epcRating: "D",
      latitude: 53.831,
      longitude: -1.497,
      publishedAt: new Date("2026-11-20T09:00:00Z"),
      officeId: north.id,
      images: [
        photo("photo-1568605114967-8130f3a36994", "Semi-detached house"),
        photo("photo-1600210492486-724fe5c67fb0", "Kitchen", 1),
      ],
      features: [
        "Four bedrooms",
        "Dining kitchen",
        "Close to Roundhay Park",
        "Driveway",
        "Council tax E",
      ].map(feature),
    },
    {
      slug: "ash-grove-headingley",
      department: Department.SALE,
      intent: Intent.SALE,
      status: PropertyStatus.UNDER_OFFER,
      exclusive: false,
      featured: false,
      propertyType: PropertyType.HOUSE,
      style: "Terraced House",
      street: "Ash Grove",
      area: "Headingley",
      city: "Leeds",
      postcode: "LS6 3CC",
      bedrooms: 3,
      bathrooms: 1,
      receptions: 2,
      pricePence: 42_500_000,
      priceQualifier: PriceQualifier.ASKING,
      summary:
        "A three-bedroom terrace near Headingley centre. Currently under offer.",
      description:
        "Ash Grove is a mid-terrace with a sitting room, a separate dining room, and a fitted kitchen. Three bedrooms and a bathroom are on the first floor. The yard at the back has a brick store. The listing is under offer and viewings are paused unless the sale falls through.",
      councilTaxBand: "C",
      epcRating: "D",
      latitude: 53.819,
      longitude: -1.576,
      publishedAt: new Date("2026-10-02T09:00:00Z"),
      officeId: west.id,
      images: [
        photo("photo-1570129477492-45c003edd2be", "Terraced house"),
      ],
      features: ["Three bedrooms", "Two reception rooms", "Rear yard", "Under offer"].map(
        feature,
      ),
    },
    {
      slug: "orchard-plot-alwoodley",
      department: Department.SALE,
      intent: Intent.SALE,
      status: PropertyStatus.AVAILABLE,
      exclusive: false,
      featured: false,
      propertyType: PropertyType.LAND,
      style: "Plot",
      street: "Orchard Plot",
      area: "Alwoodley",
      city: "Leeds",
      postcode: "LS17 7DD",
      bedrooms: null,
      bathrooms: null,
      receptions: null,
      pricePence: 89_000_000,
      priceQualifier: PriceQualifier.GUIDE,
      summary:
        "A cleared plot with a guide price, suitable for a single detached house subject to planning.",
      description:
        "The plot sits between two detached houses on a residential road in Alwoodley. Services are understood to be in the road. Any buyer will need to take their own planning advice. Guide price £890,000.",
      latitude: 53.86,
      longitude: -1.545,
      publishedAt: new Date("2026-11-12T09:00:00Z"),
      officeId: north.id,
      images: [
        photo("photo-1500382017468-9049fed747ef", "Open plot of land"),
      ],
      features: ["Residential road", "Subject to planning", "Guide price"].map(feature),
    },
    {
      slug: "old-vicarage-shadwell",
      department: Department.SALE,
      intent: Intent.SALE,
      status: PropertyStatus.AVAILABLE,
      exclusive: true,
      featured: true,
      propertyType: PropertyType.CHARACTER,
      style: "Character House",
      street: "The Old Vicarage",
      area: "Shadwell",
      city: "Leeds",
      postcode: "LS17 8EE",
      bedrooms: 4,
      bathrooms: 2,
      receptions: 3,
      pricePence: 79_500_000,
      priceQualifier: PriceQualifier.GUIDE,
      summary:
        "A stone character house in Shadwell, marketed on the exclusive list with a guide price.",
      description:
        "The Old Vicarage is a stone house set back from the lane. Reception rooms retain fireplaces and sash windows. The kitchen has been refitted, and there is a ground-floor study. Four bedrooms and two bathrooms are upstairs. The garden wraps the house and includes a timber studio. EPC E.",
      councilTaxBand: "F",
      epcRating: "E",
      latitude: 53.855,
      longitude: -1.472,
      publishedAt: new Date("2026-12-01T09:00:00Z"),
      officeId: north.id,
      images: [
        photo("photo-1564013799919-ab600027ffc6", "Character house"),
        photo("photo-1600210492490-0944c3c1c0b5", "Period sitting room", 1),
      ],
      features: [
        "Stone character house",
        "Four bedrooms",
        "Garden and studio",
        "Exclusive instruction",
        "EPC E",
      ].map(feature),
    },
    {
      slug: "river-wharf-leeds",
      department: Department.LET,
      intent: Intent.LET,
      status: PropertyStatus.AVAILABLE,
      exclusive: false,
      featured: true,
      propertyType: PropertyType.FLAT,
      style: "Apartment",
      street: "River Wharf",
      area: "Leeds City Centre",
      city: "Leeds",
      postcode: "LS1 4FF",
      bedrooms: 2,
      bathrooms: 2,
      receptions: 1,
      pricePence: 125_000,
      priceQualifier: PriceQualifier.ASKING,
      rentPeriod: RentPeriod.PCM,
      furnishing: Furnishing.FURNISHED,
      summary:
        "A furnished two-bedroom apartment on the river, available now.",
      description:
        "River Wharf is a tenth-floor apartment with a balcony looking towards the station. The open-plan kitchen and living room has space for a dining table. Both bedrooms are doubles and each has an en-suite. The flat is offered furnished, with an allocated parking space in the basement. Available now. EPC B.",
      epcRating: "B",
      availableFrom: "Now",
      latitude: 53.794,
      longitude: -1.547,
      publishedAt: new Date("2026-12-02T09:00:00Z"),
      officeId: north.id,
      images: [
        photo("photo-1502672260266-1c1ef2d93688", "City apartment living room"),
        photo("photo-1522708323590-d24dbb6b0267", "Apartment bedroom", 1),
      ],
      features: [
        "Two double bedrooms",
        "Two bathrooms",
        "Furnished",
        "Allocated parking",
        "Available now",
        "EPC B",
      ].map(feature),
    },
    {
      slug: "crescent-view-chapel-allerton",
      department: Department.LET,
      intent: Intent.LET,
      status: PropertyStatus.AVAILABLE,
      exclusive: false,
      featured: true,
      propertyType: PropertyType.HOUSE,
      style: "Terraced House",
      street: "Crescent View",
      area: "Chapel Allerton",
      city: "Leeds",
      postcode: "LS7 4GG",
      bedrooms: 3,
      bathrooms: 1,
      receptions: 1,
      pricePence: 145_000,
      priceQualifier: PriceQualifier.ASKING,
      rentPeriod: RentPeriod.PCM,
      furnishing: Furnishing.UNFURNISHED,
      summary:
        "An unfurnished three-bedroom terrace in Chapel Allerton, available from January.",
      description:
        "Crescent View is a through-terrace with a living room, a kitchen diner, and a small garden. Three bedrooms and a bathroom are on the first floor. The house is unfurnished and will be available from 5 January 2027. Council tax band B. EPC C.",
      councilTaxBand: "B",
      epcRating: "C",
      availableFrom: "5 January 2027",
      latitude: 53.83,
      longitude: -1.538,
      publishedAt: new Date("2026-11-18T09:00:00Z"),
      officeId: east.id,
      images: [
        photo("photo-1605276374104-dee2a0ed3cd6", "Terraced house exterior"),
      ],
      features: [
        "Three bedrooms",
        "Unfurnished",
        "Garden",
        "Available 5 January 2027",
        "Council tax B",
      ].map(feature),
    },
    {
      slug: "victoria-court-leeds",
      department: Department.LET,
      intent: Intent.LET,
      status: PropertyStatus.LET_AGREED,
      exclusive: false,
      featured: false,
      propertyType: PropertyType.FLAT,
      style: "Flat",
      street: "Victoria Court",
      area: "Leeds City Centre",
      city: "Leeds",
      postcode: "LS2 8HH",
      bedrooms: 1,
      bathrooms: 1,
      receptions: 1,
      pricePence: 79_500,
      priceQualifier: PriceQualifier.ASKING,
      rentPeriod: RentPeriod.PCM,
      furnishing: Furnishing.PART_FURNISHED,
      summary: "A one-bedroom flat that is now let agreed.",
      description:
        "Victoria Court is a first-floor flat with a living room, a separate kitchen, a double bedroom, and a shower room. The let has been agreed. The listing stays visible when searchers choose to include let-agreed homes.",
      epcRating: "C",
      availableFrom: "Let agreed",
      latitude: 53.801,
      longitude: -1.54,
      publishedAt: new Date("2026-09-15T09:00:00Z"),
      officeId: north.id,
      images: [
        photo("photo-1493809842364-78817add7ffb", "Apartment interior"),
      ],
      features: ["One bedroom", "Part furnished", "Let agreed"].map(feature),
    },
    {
      slug: "station-parade-chapel-allerton",
      department: Department.COMMERCIAL,
      intent: Intent.LET,
      status: PropertyStatus.AVAILABLE,
      exclusive: false,
      featured: true,
      propertyType: PropertyType.RETAIL,
      style: "Retail unit",
      street: "Station Parade",
      area: "Chapel Allerton",
      city: "Leeds",
      postcode: "LS7 3JJ",
      pricePence: 1_850_000,
      priceQualifier: PriceQualifier.ASKING,
      rentPeriod: RentPeriod.PA,
      summary:
        "A ground-floor shop on Station Parade, offered at £18,500 per annum.",
      description:
        "The unit has a glazed shop front, a sales area, a store, and a WC. The floor area is about 850 square feet. Nearby occupiers are independents. The lease is available on a new internal repairing basis. Rent £18,500 per annum.",
      floorAreaSqFt: 850,
      latitude: 53.829,
      longitude: -1.541,
      publishedAt: new Date("2026-11-25T09:00:00Z"),
      officeId: north.id,
      images: [
        photo("photo-1441986300917-64674bd600d8", "Retail shop interior"),
      ],
      features: ["850 sq ft", "Shop front", "New lease available", "£18,500 p.a."].map(
        feature,
      ),
    },
    {
      slug: "low-lane-pudsey",
      department: Department.COMMERCIAL,
      intent: Intent.SALE,
      status: PropertyStatus.AVAILABLE,
      exclusive: false,
      featured: false,
      propertyType: PropertyType.MIXED_USE,
      style: "Mixed-use building",
      street: "Low Lane",
      area: "Pudsey",
      city: "Leeds",
      postcode: "LS28 7KK",
      pricePence: 24_000_000,
      priceQualifier: PriceQualifier.OFFERS_OVER,
      summary:
        "A mixed-use building in Pudsey with a shop at street level and offices above.",
      description:
        "Low Lane is a two-storey building. The ground floor is a retail unit and the first floor is laid out as offices. The total floor area is about 2,100 square feet. Offers over £240,000 are invited for the freehold. Tenancy details are available from the West Leeds office.",
      floorAreaSqFt: 2100,
      latitude: 53.795,
      longitude: -1.66,
      publishedAt: new Date("2026-10-20T09:00:00Z"),
      officeId: west.id,
      images: [
        photo("photo-1486406146926-c627a92ad1ab", "Commercial building"),
        photo("photo-1497366216548-37526070297c", "Office interior", 1),
      ],
      features: [
        "Freehold",
        "Shop and offices",
        "About 2,100 sq ft",
        "Offers over £240,000",
      ].map(feature),
    },
  ];

  for (const listing of listings) {
    const { images, features, ...data } = listing;
    await db.property.create({
      data: {
        ...data,
        city: data.city,
        images: { create: images },
        features: { create: features },
      },
    });
  }
}

main()
  .then(async () => {
    await db.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await db.$disconnect();
    process.exit(1);
  });
