// All business details live here. To change a price, game or timing, edit this file only.

export const business = {
  name: "VPLAY ARENA",
  tagline: "Gaming Café & Esports Hub",
  phone: "7021868267",
  whatsapp: "917021868267", // country code + number, no + or spaces
  instagram: "https://www.instagram.com/vplay_arena",
  instagramHandle: "@VPlay_Arena",
  // TODO: confirm with owner. The poster shows "Shop No. 2, Shraddha Building No. 3, Thakur Complex".
  address:
    "Gokul Shop B10, Vadar Pada Rd No. 2, opp. Shraddha Building, near Celebrations Hotel, Sai Seva Nagar, Thakur Village, Kandivali East, Mumbai 400101",
  mapsLink: "https://maps.app.goo.gl/KCJ93p8yneeJncjm7",
};

export const features = [
  "Premium PC gaming",
  "Esports zone",
  "Café and refreshments",
  "Air conditioned",
  "4K, 240FPS screens",
  "High speed internet",
];

// Price per hour for 1 to 4 players. "was" is the struck-through old price.
export const ps5Rates = [
  { players: 1, was: 100, price: 80 },
  { players: 2, was: 160, price: 150 },
  { players: 3, was: 240, price: 210 },
  { players: 4, was: 320, price: 280 },
];
export const pcRate = { was: 80, price: 70 };
export const gamePass = { price: 999, hours: 15 };

export const ps5Games = [
  "FIFA 26", "WWE 26", "GTA V", "Cricket 26", "Tekken 8", "Mortal Kombat 11",
  "Asphalt Legends", "God of War Ragnarök", "Rocket League", "PUBG", "Fortnite",
  "Spider-Man 2", "Gran Turismo 7", "Spider-Man: Miles Morales",
];
export const pcGames = [
  "Dota 2", "Valorant", "Mecca Chameleon", "Asphalt Legends", "GTA V",
  "Roblox", "CS 2", "PUBG", "Stumble Guys", "Deceit 2",
];

// Opening hours. open/close are 24h clock hours; 0 to 24 means open all day.
// Index follows JavaScript's getDay(): 0 = Sunday ... 6 = Saturday.
const regular = { open: 8, close: 23 };
const allDay = { open: 0, close: 24 };
export const hours = [
  { day: "Sunday", ...regular },
  { day: "Monday", ...regular },
  { day: "Tuesday", ...regular },
  { day: "Wednesday", ...regular },
  { day: "Thursday", ...regular },
  { day: "Friday", ...allDay },
  { day: "Saturday", ...allDay },
];

export const formatHour = (h) => {
  const hh = h % 24;
  const suffix = hh >= 12 ? "PM" : "AM";
  return `${hh % 12 === 0 ? 12 : hh % 12}:00 ${suffix}`;
};
export const formatRange = (d) =>
  d.open === 0 && d.close === 24 ? "Open 24 hours" : `${formatHour(d.open)} to ${formatHour(d.close)}`;
