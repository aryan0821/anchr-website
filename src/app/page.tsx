import Header from "./components/Header";
import Hero from "./components/Hero";
import Integrations from "./components/Integrations";
import Features from "./components/Features";
import BottomLine from "./components/BottomLine";
import WhyAnchr from "./components/WhyAnchr";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <Hero />
      <Integrations />
      <Features />
      <BottomLine />
      <WhyAnchr />
      <Testimonials />
      <Contact />
      <Footer />
    </div>
  );
}