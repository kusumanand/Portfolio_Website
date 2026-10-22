import About from "@/components/About";
import CertificateViewerProvider from "@/components/CertificateViewer";
import Contact from "@/components/Contact";
import Education from "@/components/Education";
import Experience from "@/components/Experience";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Motion from "@/components/Motion";
import ProfessionalDevelopment from "@/components/ProfessionalDevelopment";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import WhatIBuild from "@/components/WhatIBuild";

export default function App() {
  return (
    <CertificateViewerProvider>
      <Motion />
      <Header />
      <main id="main">
        <Hero />
        <About />
        <WhatIBuild />
        <Experience />
        <Projects />
        <Skills />
        <ProfessionalDevelopment />
        <Education />
        <Contact />
      </main>
      <Footer />
    </CertificateViewerProvider>
  );
}
