import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import DiscoveryPanel from "./components/DiscoveryPanel";
import BrandMarquee from "./components/BrandMarquee";
import BentoPromo from "./components/BentoPromo";
import VerifiedDealers from "./components/VerifiedDealers";
import VerifiedCars from "./components/VerifiedCars";
import Features from "./components/Features";
import TrendVehicles from "./components/TrendVehicles";
import Promo from "./components/Promo";
import News from "./components/News";
import Faq from "./components/Faq";
import Footer from "./components/Footer";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <DiscoveryPanel />
        <BrandMarquee />
        <BentoPromo />
        <VerifiedDealers />
        <VerifiedCars />
        <Features />
        <TrendVehicles />
        <Promo />
        <News />
        <Faq />
      </main>
      <Footer />
    </>
  );
}