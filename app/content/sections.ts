export type SectionPage = {
  title: string;
  lede: string;
  points?: string[];
  columns?: { title: string; body: string }[];
  links?: { to: string; label: string }[];
};

export const sections: Record<string, SectionPage> = {
  selling: {
    title: "Selling",
    lede: "A Henosis negotiator will visit, talk through prices nearby, and agree how your home should be marketed.",
    points: [
      "Free market appraisal at the property.",
      "Photography, a floor plan, and a listing on this site.",
      "Accompanied viewings and offer negotiation.",
    ],
    links: [
      { to: "/valuation?type=sale", label: "Book a sales valuation" },
      { to: "/properties", label: "Browse homes for sale" },
    ],
  },
  buying: {
    title: "Buying",
    lede: "Search the current instructions, or tell us what you need and the local office will call when something fits.",
    points: [
      "First-time buyers, movers, and people selling with another agent are all welcome.",
      "Ask the branch about stamp duty before you offer.",
    ],
    links: [
      { to: "/properties", label: "Homes for sale" },
      { to: "/property-finder", label: "Priority property finder" },
      { to: "/calculators/stamp-duty", label: "Stamp duty calculator" },
      { to: "/mortgages", label: "Mortgage introductions" },
    ],
  },
  exclusive: {
    title: "Exclusive",
    lede: "A tighter instruction for higher-value homes: one negotiator, a printed brochure, and a place on the exclusive list.",
    points: [
      "Dedicated sales contact for the length of the instruction.",
      "Brochure, photography, and a floor plan prepared for that house.",
      "Listed in the exclusive collection on this site.",
    ],
    links: [
      { to: "/properties?exclusive=1", label: "View exclusive properties" },
      { to: "/valuation?type=sale", label: "Request an appraisal" },
    ],
  },
  landlords: {
    title: "Landlords",
    lede: "Choose a let-only service or full management. Both start with marketing, viewings, and referencing.",
    columns: [
      {
        title: "Let only",
        body: "We market the property, host viewings, reference the tenant, collect the first month’s rent and deposit, and prepare the tenancy agreement. You manage the let after move-in.",
      },
      {
        title: "Fully managed",
        body: "Everything in let only, plus rent collection, maintenance instructions, inspection visits, and a checkout against the inventory at the end of the tenancy.",
      },
    ],
    links: [
      { to: "/valuation?type=rental", label: "Book a rental valuation" },
      { to: "/calculators/rental-yield", label: "Rental yield calculator" },
      { to: "/properties?department=LET", label: "Homes to let" },
    ],
  },
  tenants: {
    title: "Tenants",
    lede: "Search homes to let, book a viewing, and use the repair form once you have moved in.",
    points: [
      "Viewings are arranged by the office that holds the instruction.",
      "Report a repair online once your tenancy has started. Photo upload comes in a later pass.",
    ],
    links: [
      { to: "/properties?department=LET", label: "Homes to let" },
      { to: "/repairs", label: "Report a repair" },
      { to: "/property-finder", label: "Register what you are looking for" },
    ],
  },
  commercial: {
    title: "Commercial",
    lede: "Shops, offices, and mixed-use buildings for sale or to let across Leeds.",
    points: [
      "Sales and lettings are listed together. Filter by deal type and floor area.",
      "Ask for a market appraisal before you bring a unit to market.",
    ],
    links: [
      { to: "/properties?department=COMMERCIAL", label: "Commercial listings" },
      { to: "/valuation?type=commercial", label: "Commercial appraisal" },
    ],
  },
  investments: {
    title: "Investments",
    lede: "Advice for a first buy-to-let and for owners adding to a portfolio, including mixed-use buildings.",
    points: [
      "We introduce stock we are selling and buildings we know are being prepared off-market.",
      "Yield figures on the calculator are a guide. They are not a valuation.",
    ],
    links: [
      { to: "/valuation?type=rental", label: "Talk to the lettings team" },
      { to: "/calculators/rental-yield", label: "Rental yield calculator" },
      { to: "/calculators/capital-gains", label: "Capital gains calculator" },
    ],
  },
  about: {
    title: "About Henosis",
    lede: "Henosis is a Leeds estate agency with three offices covering north, east, and west Leeds.",
    points: [
      "Residential sales, lettings, and commercial property sit in the same business.",
      "Each listing names the office that can arrange a viewing.",
    ],
    links: [
      { to: "/team", label: "Meet the team" },
      { to: "/contact", label: "Contact an office" },
      { to: "/areas", label: "Area guides" },
    ],
  },
  repairs: {
    title: "Report a repair",
    lede: "Tenants of managed properties can tell us what has failed. Saving the report and attaching a photo will be added in a later pass.",
    points: [
      "For anything unsafe, call the office on your tenancy paperwork first.",
      "Out-of-hours numbers will be published with each office when the repair desk is switched on.",
    ],
    links: [{ to: "/contact", label: "Office phone numbers" }],
  },
  mortgages: {
    title: "Mortgages",
    lede: "Henosis introduces buyers to independent mortgage advisers. We do not arrange the loan ourselves.",
    points: [
      "First-time buyers, home movers, and landlords remortgaging can ask for an introduction.",
      "The enquiry form will be added in a later pass. Until then, call the North Leeds office.",
    ],
    links: [{ to: "/contact", label: "Call an office" }],
  },
  "property-finder": {
    title: "Priority property finder",
    lede: "Tell an office the area, budget, and number of bedrooms you need. We will call when a matching instruction comes in.",
    points: [
      "This covers homes for sale, homes to let, and commercial requirements.",
      "The registration form is not saved yet. Call or email the office that covers the area.",
    ],
    links: [
      { to: "/properties", label: "Search current stock" },
      { to: "/contact", label: "Contact an office" },
    ],
  },
};

export const legalPages: Record<string, SectionPage> = {
  privacy: {
    title: "Privacy",
    lede: "A full privacy notice will be published before the enquiry forms start storing personal data.",
    points: [
      "Listing pages do not ask you to create an account.",
      "Office contact details on this site are example addresses for the skeleton.",
    ],
  },
  terms: {
    title: "Terms of use",
    lede: "The particulars on each listing are a guide. You should inspect a property and take your own advice before you commit.",
    points: [
      "Prices, availability, and floor areas can change.",
      "Measurements in the description are approximate.",
    ],
  },
  cookies: {
    title: "Cookies",
    lede: "This skeleton does not set analytics or advertising cookies.",
  },
  complaints: {
    title: "Complaints",
    lede: "Write to the office that handled your sale, let, or management instruction. A complaints procedure will be published with the live agency.",
  },
  fees: {
    title: "Fees",
    lede: "Sales, let-only, and fully managed fees will be listed here before instructions are taken. Nothing on this skeleton is a quote.",
  },
};

export const calculators: Record<string, SectionPage> = {
  "stamp-duty": {
    title: "Stamp duty calculator",
    lede: "The calculator will estimate residential stamp duty from a purchase price. The sums are not built in this pass.",
    links: [{ to: "/properties", label: "Homes for sale" }],
  },
  "capital-gains": {
    title: "Capital gains calculator",
    lede: "The calculator will sketch a gain from a purchase price, sale price, and costs. It is not tax advice, and the maths comes later.",
    links: [{ to: "/investments", label: "Investment service" }],
  },
  "rental-yield": {
    title: "Rental yield calculator",
    lede: "The calculator will divide annual rent by the purchase price. It will be added in a later pass.",
    links: [
      { to: "/properties?department=LET", label: "Homes to let" },
      { to: "/landlords", label: "Landlord services" },
    ],
  },
};
