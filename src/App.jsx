import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import Pain from "./components/Pain.jsx";
import HowItWorks from "./components/HowItWorks.jsx";
import Timeline from "./components/Timeline.jsx";
import LeadForm from "./components/LeadForm.jsx";
import Faq from "./components/Faq.jsx";
import Footer from "./components/Footer.jsx";
import StickyCta from "./components/StickyCta.jsx";

export default function App() {
  return (
    <>
      <Header />
      <main id="topo">
        <Hero />
        <Pain />
        <HowItWorks />
        <Timeline />
        <LeadForm />
        <Faq />
      </main>
      <Footer />
      <StickyCta />
    </>
  );
}
