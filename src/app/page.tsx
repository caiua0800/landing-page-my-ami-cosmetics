import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Results from "@/components/Results";
import WhyUs from "@/components/WhyUs";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="bg-[#FAF8F5] overflow-x-hidden">
      <Navbar />
      <Hero />
      <Services />
      <Results />
      <WhyUs />
      <Contact />
      <Footer />
    </main>
  );
}
