import Hero from "@/app/home/Hero";
import WhyChooseUsSection from "./home/WhyChooseUsSection";

import Footer from "./layout/Footer";
import About from "./home/About";
import Services from "./home/Services";
import SignatureRitual from "./home/SignatureRitual";
import Gallery from "./home/Gallery";
import Testimonials from "./home/ClientTestimonials";
import CtaBanner from "./home/CtaBanner";

export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <Services />
      <SignatureRitual />
      <WhyChooseUsSection />
      <Gallery />
      <Testimonials />
      <CtaBanner />
      <Footer /> 
      {/* <ServicesSection />
      <GallerySection />
      <WhyChooseUsSection />
      <ClientTestimonials />
      
      <Footer /> */}
    </main>
  );
}