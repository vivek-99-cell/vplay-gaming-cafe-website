import { ps5Rates, pcRate, gamePass, features } from "../data/info";

export default function Pricing() {
  return (
    <section id="pricing" className="section">
      <h2>Rates per hour</h2>
      <ul className="features">
        {features.map((f) => <li key={f}>{f}</li>)}
      </ul>

      <div className="grid-2">
        <div className="panel">
          <h3>PS5</h3>
          {ps5Rates.map((r) => (
            <div className="rate" key={r.players}>
              <span>{r.players} {r.players === 1 ? "player" : "players"}</span>
              <span><s>₹{r.was}</s> <b>₹{r.price}</b></span>
            </div>
          ))}
        </div>
        <div className="panel">
          <h3>PC</h3>
          <div className="rate">
            <span>Per hour</span>
            <span><s>₹{pcRate.was}</s> <b>₹{pcRate.price}</b></span>
          </div>
          <div className="pass">
            <h3>VIP Game Pass</h3>
            <p className="big">₹{gamePass.price} <small>for {gamePass.hours} hours</small></p>
            <p className="note">Advance booking only. Limited offer, terms apply.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
