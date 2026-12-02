import { useMemo, useState } from "react";
import { ps5Rates, pcRate, gamePass, ps5Games, pcGames, hours, formatHour } from "../data/info";

const today = () => new Date().toISOString().split("T")[0];
const initial = { name: "", contact: "", platform: "PS5", game: "", players: 1, hours: 1, date: "", slot: "" };

// MOCK: pretends to send the booking to the owner.
// Later, replace the body with fetch() to Google Apps Script or open a WhatsApp link.
function submitBooking(booking) {
  return new Promise((resolve) => setTimeout(() => resolve(booking), 1200));
}

// Defined outside BookingForm so inputs keep focus while typing
function Field({ label, error, children }) {
  return (
    <label className="field">
      <span>{label}</span>
      {children}
      {error && <em className="error">{error}</em>}
    </label>
  );
}

export default function BookingForm() {
  const [form, setForm] = useState(initial);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | success

  const isPass = form.platform === "VIP Game Pass";
  const games = form.platform === "PS5" ? ps5Games : pcGames;

  const set = (name, value) => setForm((f) => ({ ...f, [name]: value }));
  const onChange = (e) => {
    const { name, value } = e.target;
    if (name === "platform") setForm((f) => ({ ...f, platform: value, game: "" }));
    else set(name, value);
  };

  // Time slots depend on the weekday chosen (Fri/Sat are 24 hours)
  const slots = useMemo(() => {
    if (!form.date) return [];
    const d = hours[new Date(form.date + "T00:00").getDay()];
    const list = [];
    for (let h = d.open; h < d.close; h++) list.push(formatHour(h));
    return list;
  }, [form.date]);

  const price = isPass
    ? gamePass.price
    : form.platform === "PC"
    ? pcRate.price * form.hours
    : ps5Rates[form.players - 1].price * form.hours;

  const validate = () => {
    const e = {};
    if (form.name.trim().length < 2) e.name = "Enter your name.";
    const c = form.contact.trim();
    if (!/^[6-9]\d{9}$/.test(c) && !/^\S+@\S+\.\S+$/.test(c))
      e.contact = "Enter a 10-digit mobile number or a valid email.";
    if (!isPass && !form.game) e.game = "Choose a game.";
    if (!form.date) e.date = "Choose a date.";
    else if (form.date < today()) e.date = "Date can't be in the past.";
    if (!form.slot) e.slot = "Choose a start time.";
    return e;
  };

  const onSubmit = async (ev) => {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) return;
    setStatus("sending");
    await submitBooking({ ...form, price });
    setStatus("success");
  };

  if (status === "success") {
    return (
      <section id="booking" className="section">
        <div className="panel success" role="status">
          <h2>Booking request sent</h2>
          <p>Thanks {form.name}. The owner will contact you on <b>{form.contact}</b> to confirm. Your slot is not guaranteed until you hear back.</p>
          <ul className="summary">
            <li>{form.platform}{!isPass && ` · ${form.game}`}</li>
            {form.platform === "PS5" && <li>{form.players} {form.players === 1 ? "player" : "players"}</li>}
            <li>{form.date}, {form.slot}</li>
            <li>{isPass ? `${gamePass.hours} hours` : `${form.hours} ${form.hours === 1 ? "hour" : "hours"}`} · ₹{price}</li>
          </ul>
          <button className="btn primary" onClick={() => { setForm(initial); setErrors({}); setStatus("idle"); }}>
            Make another booking
          </button>
        </div>
      </section>
    );
  }

  return (
    <section id="booking" className="section">
      <h2>Book a session</h2>
      <form className="panel form" onSubmit={onSubmit} noValidate>
        <Field label="Platform">
          <select name="platform" value={form.platform} onChange={onChange}>
            <option>PS5</option><option>PC</option><option>VIP Game Pass</option>
          </select>
        </Field>

        {!isPass && (
          <Field label="Game" error={errors.game}>
            <select name="game" value={form.game} onChange={onChange}>
              <option value="">Select a game</option>
              {games.map((g) => <option key={g}>{g}</option>)}
            </select>
          </Field>
        )}

        {form.platform === "PS5" && (
          <Field label="Players">
            <select value={form.players} onChange={(e) => set("players", +e.target.value)}>
              {ps5Rates.map((r) => <option key={r.players} value={r.players}>{r.players}</option>)}
            </select>
          </Field>
        )}

        {!isPass && (
          <Field label="Hours">
            <select value={form.hours} onChange={(e) => set("hours", +e.target.value)}>
              {[1, 2, 3, 4, 5, 6].map((h) => <option key={h} value={h}>{h}</option>)}
            </select>
          </Field>
        )}

        <Field label="Date" error={errors.date}>
          <input type="date" min={today()} value={form.date}
            onChange={(e) => setForm((f) => ({ ...f, date: e.target.value, slot: "" }))} />
        </Field>

        <Field label="Start time" error={errors.slot}>
          <select name="slot" value={form.slot} onChange={onChange} disabled={!form.date}>
            <option value="">{form.date ? "Select a time" : "Pick a date first"}</option>
            {slots.map((s) => <option key={s}>{s}</option>)}
          </select>
        </Field>

        <Field label="Your name" error={errors.name}>
          <input name="name" value={form.name} onChange={onChange} autoComplete="name" />
        </Field>

        <Field label="Mobile number or email" error={errors.contact}>
          <input name="contact" value={form.contact} onChange={onChange} autoComplete="tel" />
        </Field>

        {isPass && <p className="note full">The VIP Game Pass is advance booking only. The owner will confirm the terms with you.</p>}

        <div className="total full">
          <span>Estimated price</span><b>₹{price}</b>
        </div>
        <button className="btn primary full" disabled={status === "sending"}>
          {status === "sending" ? "Sending…" : "Send booking request"}
        </button>
      </form>
    </section>
  );
}
