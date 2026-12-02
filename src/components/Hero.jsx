import { useEffect, useState } from "react";
import { business, hours } from "../data/info";

function useIsOpen() {
  const compute = () => {
    const now = new Date();
    const today = hours[now.getDay()];
    return now.getHours() >= today.open && now.getHours() < today.close;
  };
  const [open, setOpen] = useState(compute);
  useEffect(() => {
    const id = setInterval(() => setOpen(compute()), 60000);
    return () => clearInterval(id);
  }, []);
  return open;
}

export default function Hero() {
  const isOpen = useIsOpen();
  return (
    <header id="home" className="hero">
      <p className={`status ${isOpen ? "on" : "off"}`}>
        <span className="dot" /> {isOpen ? "Open now" : "Closed right now"}
      </p>
      <h1>
        <span>VPLAY</span>
        <span className="purple">ARENA</span>
      </h1>
      <p className="tagline">{business.tagline} in Kandivali East, Mumbai</p>
      <p className="slogan">Eat. Play. Sleep. Game. Repeat.</p>
      <div className="actions">
        <a className="btn primary" href="#booking">Book a session</a>
        <a className="btn" href={`tel:${business.phone}`}>Call {business.phone}</a>
      </div>
    </header>
  );
}
