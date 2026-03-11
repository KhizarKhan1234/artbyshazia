import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Gallery from "@/components/Gallery";
import Exhibitions from "@/components/Exhibitions";
import ArtistStatement from "@/components/ArtistStatement";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <Hero />
      <About />
      <Gallery />
      <Exhibitions />
      <ArtistStatement />
      <Contact />
      <Footer />
    </div>
  );
};

export default Index;
