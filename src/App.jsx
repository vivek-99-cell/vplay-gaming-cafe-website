import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Pricing from "./components/Pricing";
import Games from "./components/Games";
import BookingForm from "./components/BookingForm";
import Footer from "./components/Footer";
import { business } from "./data/info";

export default function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <main>
        <Pricing />
        <Games />
        <BookingForm />
      </main>
      <Footer />
      <a className="wa" href={`https://wa.me/${business.whatsapp}?text=Hi%20VPLAY%20ARENA%2C%20I%20want%20to%20book%20a%20session`}
         target="_blank" rel="noreferrer">WhatsApp us</a>
    </>
  );
}
