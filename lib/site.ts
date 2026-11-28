// Central site configuration. Update contact details, links and notices here.

export const site = {
  name: "Haridwar DPS",
  fullName: "Haridwar DPS, Pherupur",
  formerly: "Delhi Public School Pherupur, Haridwar",
  trust: "Haridwar Dev Path Sansthanam Trust",
  motto: "Service Before Self",
  tagline: "Rooted in values. Ready for the world.",
  address: {
    line1: "Laksar Road (Haridwar–Laksar Highway)",
    line2: "Pherupur, Haridwar",
    state: "Uttarakhand – 249404",
  },
  phones: ["+91 7417654001", "+91 7417654002"],
  email: "info@dpspherupur.com",
  website: "https://dpspherupur.com",
  cbse: { affiliation: "3530678", schoolCode: "80148" },
  links: {
    onlineAdmission: "https://dpspherupur.admissionpedia.com",
    erpLogin: "https://dpspherupur.edunexttechnologies.com",
  },
  mapQuery: "Delhi Public School Pherupur, Laksar Road, Haridwar, Uttarakhand 249404",
} as const;

export const telHref = (p: string) => `tel:${p.replace(/\s/g, "")}`;

export type NavItem = { label: string; href: string; description?: string };
export type NavGroup = { label: string; href?: string; items?: NavItem[] };

export const nav: NavGroup[] = [
  { label: "Home", href: "/" },
  {
    label: "About",
    items: [
      { label: "About Us", href: "/about", description: "Our trust, campus and story" },
      { label: "School Motto", href: "/about/motto", description: "Service Before Self" },
      { label: "Vision & Mission", href: "/about/vision-mission", description: "Our educational philosophy" },
      { label: "Objectives", href: "/about/objectives", description: "What we strive for" },
      { label: "The Logo", href: "/about/logo", description: "Sun, Conch, Lamp & Lotus" },
      { label: "Infrastructure", href: "/infrastructure", description: "Labs, library, sports & more" },
      { label: "Committees", href: "/about/committees", description: "SMC, POCSO & PTA" },
    ],
  },
  {
    label: "Leadership",
    items: [
      { label: "Founder's Message", href: "/leadership/founder" },
      { label: "President's Message", href: "/leadership/president" },
      { label: "Principal's Message", href: "/leadership/principal" },
    ],
  },
  { label: "Admissions", href: "/admissions" },
  {
    label: "Academics",
    items: [
      { label: "Academics Overview", href: "/academics", description: "Curriculum, approach & calendar" },
      { label: "Secondary & Senior Secondary", href: "/academics/secondary", description: "Classes IX–XII, streams & board exams" },
      { label: "School Timing", href: "/students#timing" },
      { label: "Downloads", href: "/downloads" },
    ],
  },
  {
    label: "Zones",
    items: [
      { label: "Parent Zone", href: "/parents", description: "Guidelines, fee rules, TC & transport" },
      { label: "Student Zone", href: "/students", description: "Guidelines, attendance, uniform & timing" },
    ],
  },
  {
    label: "Media",
    items: [
      { label: "Photo & Video Gallery", href: "/gallery" },
      { label: "News & Events", href: "/news" },
    ],
  },
  { label: "Contact", href: "/contact" },
];

// Scrolling notices shown below the hero. Keep these current.
export const notices = [
  "Admissions open up to Class XI, including Senior Secondary streams. Register online today",
  "Science, Commerce and Humanities streams in Senior Secondary (Classes XI–XII)",
  "CBSE Mandatory Disclosure available in the Download Section",
  "Every student carries an RFID-enabled identity card for safety",
  "Parents: please deposit monthly fees before the 10th of each month",
  "Visit our campus on Laksar Road, Pherupur. Call +91 7417654001",
];
