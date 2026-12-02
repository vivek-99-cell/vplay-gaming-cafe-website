import { useState } from "react";
import { ps5Games, pcGames } from "../data/info";

export default function Games() {
  const [tab, setTab] = useState("PS5");
  const list = tab === "PS5" ? ps5Games : pcGames;
  return (
    <section id="games" className="section">
      <h2>Games you can play</h2>
      <div className="tabs" role="tablist">
        {["PS5", "PC"].map((t) => (
          <button key={t} role="tab" aria-selected={tab === t}
            className={tab === t ? "tab active" : "tab"} onClick={() => setTab(t)}>
            {t} ({t === "PS5" ? ps5Games.length : pcGames.length})
          </button>
        ))}
      </div>
      <ul className="games">
        {list.map((g) => <li key={g}>{g}</li>)}
      </ul>
    </section>
  );
}
