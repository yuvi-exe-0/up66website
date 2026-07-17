import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import WhyChooseUs from "@/components/WhyChooseUs";
import FeaturedMenu from "@/components/FeaturedMenu";
import Gallery from "@/components/Gallery";
import Reviews from "@/components/Reviews";
import Stats from "@/components/Stats";
import VisitUs from "@/components/VisitUs";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <About />
      <WhyChooseUs />
      <FeaturedMenu />
      <Gallery />
      <Reviews />
      <Stats />
      <VisitUs />
      <ContactForm />
      <Footer />
    </main>
  );
}
