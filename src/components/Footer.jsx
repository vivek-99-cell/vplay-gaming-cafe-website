import { business, hours, formatRange } from "../data/info";

export default function Footer() {
  const todayIndex = new Date().getDay();
  return (
    <footer id="visit" className="section">
      <h2>Visit us</h2>
      <div className="grid-2">
        <div className="panel">
          <h3>Opening hours</h3>
          {hours.map((d, i) => (
            <div key={d.day} className={`rate ${i === todayIndex ? "today" : ""}`}>
              <span>{d.day}{i === todayIndex && " (today)"}</span><span>{formatRange(d)}</span>
            </div>
          ))}
        </div>
        <div className="panel">
          <h3>Find us</h3>
          <p>{business.address}</p>
          <p><a href={business.mapsLink} target="_blank" rel="noreferrer">Open in Google Maps</a></p>
          <p>Call or WhatsApp: <a href={`tel:${business.phone}`}>{business.phone}</a></p>
          <p>Instagram: <a href={business.instagram} target="_blank" rel="noreferrer">{business.instagramHandle}</a></p>
        </div>
      </div>
      <p className="copy">© {new Date().getFullYear()} {business.name}</p>
    </footer>
  );
}
