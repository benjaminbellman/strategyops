import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import BuiltFor from "@/components/BuiltFor";
import Capabilities from "@/components/Capabilities";
import CaseStudies from "@/components/CaseStudies";
import Artifacts from "@/components/Artifacts";
import About from "@/components/About";
import Testimonials from "@/components/Testimonials";
import EngagementModels from "@/components/EngagementModels";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <BuiltFor />
        <Capabilities />
        <CaseStudies />
        <Artifacts />
        <About />
        <Testimonials />
        <EngagementModels />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
