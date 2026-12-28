import { Navbar } from "@/layout/Navbar";
import { Hero } from "@/sections/Hero";
import { Projects } from "@/sections/Projects";
import { About } from "@/sections/About";
import { Certificates } from "@/sections/Certificates";
import { Contact } from "@/sections/Contact";
import { Footer } from "@/layout/Footer";

export default function App() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Navbar />
      <main id="main">
        <Hero />
        <Projects />
        <About />
        <Certificates />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
