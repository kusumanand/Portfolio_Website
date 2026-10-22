import About from "@/components/About";
import CertificateViewerProvider from "@/components/CertificateViewer";
import Certificates from "@/components/Certificates";
import Contact from "@/components/Contact";
import Education from "@/components/Education";
import Experience from "@/components/Experience";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Motion from "@/components/Motion";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";

export default function App() {
  return (
    <CertificateViewerProvider>
      <Motion />
      <Header />
      <main id="main">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Certificates />
        <Education />
        <Contact />
      </main>
      <Footer />
    </CertificateViewerProvider>
  );
}
