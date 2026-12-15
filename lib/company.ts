export const company = {
  name: "Covenant Infra Projects LLP",
  legalName: "COVENANT INFRA PROJECTS LLP",
  llpin: "ACD-3042",
  status: "Active",
  incorporated: "2023-10-10",
  incorporatedLabel: "10 October 2023",
  roc: "Registrar of Companies, Hyderabad",
  website: "https://www.cipindia.co.in",
  domain: "www.cipindia.co.in",
  email: "info@cipindia.co.in",
  phoneDisplay: "+91 89779 17181",
  phoneTel: "+918977917181",
  whatsapp: "918977917181",
  hours: "Monday–Saturday, 9:30 AM – 6:00 PM",
  hoursClosed: "Sunday closed",
  filingsUrl: "https://www.zaubacorp.com/COVENANT-INFRA-PROJECTS-LLP-ACD-3042",
  geo: { lat: 17.400916, lng: 78.488983 },
  address: {
    floor: "2nd Floor, LKR Arcade",
    landmark: "Above TVS Showroom",
    house: "H. No. 3-6-664/53/202",
    area: "Himayatnagar",
    city: "Hyderabad",
    state: "Telangana",
    pin: "500029",
    country: "India",
  },
  partners: [
    {
      name: "David Swaroop Reddy Sunkugari",
      photo: "",
      din: "10349110",
      role: "Designated Partner",
      appointed: "10 October 2023",
    },
    {
      name: "Dhonapati Krishna Reddy",
      photo: "",
      din: "10349109",
      role: "Designated Partner",
      appointed: "10 October 2023",
    },
  ],
} as const;

export function streetAddress() {
  const a = company.address;
  return `${a.house}, ${a.floor}, ${a.landmark}`;
}

export function cityLine() {
  const a = company.address;
  return `${a.area}, ${a.city}, ${a.state} ${a.pin}`;
}

export function fullAddress() {
  return `${streetAddress()}, ${cityLine()}, ${company.address.country}`;
}

export function mapsUrl() {
  const q = encodeURIComponent(
    `LKR Arcade, Himayatnagar, Hyderabad ${company.address.pin}`,
  );
  return `https://www.google.com/maps/search/?api=1&query=${q}`;
}

export function mapEmbedUrl() {
  const { lat, lng } = company.geo;
  const bbox = `${lng - 0.012},${lat - 0.008},${lng + 0.012},${lat + 0.008}`;
  return `https://www.openstreetmap.org/export/embed.html?bbox=${encodeURIComponent(bbox)}&layer=mapnik&marker=${lat}%2C${lng}`;
}

export function whatsappUrl(text?: string) {
  const base = `https://wa.me/${company.whatsapp}`;
  if (!text) return base;
  return `${base}?text=${encodeURIComponent(text)}`;
}
