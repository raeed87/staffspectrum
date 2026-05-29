import Navbar from "../components/Navbar/Navbar";
import Hero from "../components/Hero/Hero";
import Services from "../components/Services/Services";
import Impact from "../components/Impact/Impact";
import Partnership from "../components/Partnership/Partnership";
import Testimonials from "../components/Testimonials/Testimonials";
import FAQ from "../components/FAQ/FAQ";
import Footer from "../components/Footer/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Impact />
        <Partnership />
        <Testimonials />
        <FAQ />
      </main>
      <Footer />
    </>
  );
}
