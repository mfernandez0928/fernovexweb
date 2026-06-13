import Hero from "../components/Hero";
import Ticker from "../components/Ticker";
import Products from "../components/Products";
import Partners from "../components/Partners";
import About from "../components/About";
import TradingDisclaimer from "../components/TradingDisclaimer";
import Contact from "../components/Contact";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Ticker />
      <Products />
      <Partners />
      <About />
      <TradingDisclaimer />
      <Contact />
    </>
  );
}
