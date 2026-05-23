import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Stats from "../components/Stats";
import Menu from "../components/Menu";
import Testimonials from "../components/Testimonials";
import Gallery from "../components/Gallery";
import ModelSlider from "../components/ModelSlider";
import VideoSection from "../components/VideoSection";
import InvestorSection from "../components/InvestorSection";
import ContactSection from "../components/ContactSection";
import Footer from "../components/Footer";
import Reveal from "../components/Reveal"
import { Helmet } from "react-helmet-async";

function Home() {
  return (
    <>
       <Helmet>

        <title>
        Fiery Pot Foods | Fast Growing Food Franchise in India
        </title>

        <meta
        name="description"
        content="Fiery Pot Foods is India's fastest growing food franchise. Investment starts from ₹10 lakhs. Explore menu, franchise opportunities and offers."
        />

        <meta
        name="keywords"
        content="Fiery Pot Foods, food franchise, franchise in India, momos franchise, rolls franchise, fast food franchise"
        />

        <meta
        property="og:title"
        content="Fiery Pot Foods"
        />

        <meta
        property="og:description"
        content="Investment starts from ₹10 lakhs"
        />

        </Helmet>

      <Navbar />

      <Hero />
      
      <Reveal>
      <Gallery />
      </Reveal>

      <Reveal>
      <Menu />
      </Reveal>
      
      {/* <Stats /> */}
      
       <Reveal>
      <InvestorSection />
      </Reveal>

       <Reveal>
      <VideoSection />
      </Reveal>

      <Reveal>
      <ModelSlider />
      </Reveal>

      <Reveal>
      <Testimonials />
      </Reveal>

      <Reveal>
      <ContactSection />
      </Reveal>
    
      <Footer />
      
      
      
      {/* <Franchise /> */}
      
      
      
     
      
      
    </>
  );
}

export default Home;