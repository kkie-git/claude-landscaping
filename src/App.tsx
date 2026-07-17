import Header from "./components/Header";
import Hero from "./components/Hero";
import ProblemSection from "./components/ProblemSection";
import Services from "./components/Services";
import SocialProof from "./components/SocialProof";
import WhyChooseUs from "./components/WhyChooseUs";
import ContactForm from "./components/ContactForm";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <Header />
      <main id="main-content">
        <Hero />
        <ProblemSection />
        <Services />
        <SocialProof />
        <WhyChooseUs />
        <ContactForm />
      </main>
      <Footer />
    </>
  );
}

export default App;
