// Fictional demo data. Not real people, businesses, or license numbers.
// Modeled loosely on real CA BSIS ("Guard Card") licensing conventions
// for authenticity, since California requires all security guards to
// hold a state-issued Guard Card.

export const SPECIALTIES = [
  "Event Security", "Retail Loss Prevention", "Residential/Estate",
  "Executive Protection", "Construction Site", "Nightclub/Venue",
  "Corporate/Office", "Armed Response",
];

export const NEIGHBORHOODS = [
  "SoMa", "Mission", "Financial District", "Castro", "Marina",
  "Tenderloin", "Richmond", "Sunset", "Hayes Valley", "North Beach",
];

export const guards = [
  {
    id: "g001", name: "Marcus Reyes", photo: "MR",
    licenseNumber: "BSIS-4471982", licenseExpires: "2027-03-14",
    armed: true, verified: true, yearsExperience: 9,
    hourlyRate: 42, rating: 4.9, reviewCount: 61,
    specialties: ["Executive Protection", "Event Security"],
    neighborhood: "Financial District",
    bio: "Former military police, 9 years in executive protection and high-profile event security across the Bay Area.",
  },
  {
    id: "g002", name: "Jasmine Okafor", photo: "JO",
    licenseNumber: "BSIS-3390214", licenseExpires: "2026-11-02",
    armed: false, verified: true, yearsExperience: 5,
    hourlyRate: 32, rating: 4.8, reviewCount: 44,
    specialties: ["Retail Loss Prevention", "Corporate/Office"],
    neighborhood: "SoMa",
    bio: "Specializes in retail LP and de-escalation. Trained in CPTED (crime prevention through environmental design).",
  },
  {
    id: "g003", name: "David Chen", photo: "DC",
    licenseNumber: "BSIS-2287103", licenseExpires: "2027-06-30",
    armed: true, verified: true, yearsExperience: 12,
    hourlyRate: 48, rating: 5.0, reviewCount: 89,
    specialties: ["Armed Response", "Residential/Estate", "Executive Protection"],
    neighborhood: "Marina",
    bio: "12 years protecting residential estates and high-net-worth clients throughout SF and Marin.",
  },
  {
    id: "g004", name: "Priya Nair", photo: "PN",
    licenseNumber: "BSIS-5512207", licenseExpires: "2026-09-18",
    armed: false, verified: true, yearsExperience: 3,
    hourlyRate: 28, rating: 4.6, reviewCount: 19,
    specialties: ["Event Security", "Nightclub/Venue"],
    neighborhood: "Mission",
    bio: "Weekend and nightlife specialist, fluent in de-escalation for high-capacity venues.",
  },
  {
    id: "g005", name: "Anthony Guzman", photo: "AG",
    licenseNumber: "BSIS-1187645", licenseExpires: "2027-01-22",
    armed: false, verified: true, yearsExperience: 7,
    hourlyRate: 35, rating: 4.7, reviewCount: 52,
    specialties: ["Construction Site", "Corporate/Office"],
    neighborhood: "Tenderloin",
    bio: "Overnight and construction site security, experienced with SFPD coordination for active sites.",
  },
  {
    id: "g006", name: "Tanya Brooks", photo: "TB",
    licenseNumber: "BSIS-6634091", licenseExpires: "2026-12-05",
    armed: true, verified: true, yearsExperience: 6,
    hourlyRate: 40, rating: 4.9, reviewCount: 33,
    specialties: ["Event Security", "Executive Protection"],
    neighborhood: "Hayes Valley",
    bio: "Former SFPD, now specializing in event and dignitary protection for galas and private functions.",
  },
  {
    id: "g007", name: "Oscar Lima", photo: "OL",
    licenseNumber: "BSIS-9902187", licenseExpires: "2025-08-11",
    armed: false, verified: false, yearsExperience: 2,
    hourlyRate: 26, rating: 4.3, reviewCount: 8,
    specialties: ["Retail Loss Prevention"],
    neighborhood: "Sunset",
    bio: "New to the platform, background check in progress. Retail security background.",
  },
  {
    id: "g008", name: "Grace Kim", photo: "GK",
    licenseNumber: "BSIS-3348820", licenseExpires: "2027-02-27",
    armed: false, verified: true, yearsExperience: 8,
    hourlyRate: 34, rating: 4.8, reviewCount: 71,
    specialties: ["Corporate/Office", "Residential/Estate"],
    neighborhood: "Castro",
    bio: "Corporate and residential access control specialist, bilingual (English/Korean).",
  },
];

export const reviews = {
  g001: [
    { author: "Elena V.", rating: 5, date: "2026-07-02", text: "Extremely professional at our product launch. Handled a difficult situation calmly." },
    { author: "James T.", rating: 5, date: "2026-05-14", text: "Booked Marcus for a two-day executive visit. On time, sharp, discreet." },
  ],
  g002: [
    { author: "SoMa Retail Co.", rating: 5, date: "2026-06-20", text: "Shrink dropped noticeably in the first month. Great communicator with staff too." },
  ],
  g003: [
    { author: "Private Client", rating: 5, date: "2026-07-10", text: "David has covered our estate for over a year. Completely trust him." },
    { author: "Anna R.", rating: 5, date: "2026-04-02", text: "Best in class. Worth every dollar." },
  ],
};

export const bookingRequests = [
  { id: "b101", guardId: "g001", client: "Bloom Events SF", date: "2026-08-22", hours: 6, status: "pending", location: "Ferry Building, SF" },
  { id: "b102", guardId: "g003", client: "Pacific Heights Residence", date: "2026-08-19", hours: 12, status: "confirmed", location: "Pacific Heights, SF" },
  { id: "b103", guardId: "g004", client: "The Underground SF", date: "2026-08-23", hours: 5, status: "pending", location: "Mission, SF" },
  { id: "b104", guardId: "g002", client: "Union Square Retail Group", date: "2026-08-18", hours: 40, status: "confirmed", location: "Union Square, SF" },
];
