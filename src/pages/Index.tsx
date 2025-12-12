import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import WhyChooseUs from "@/components/WhyChooseUs";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <>
      <Helmet>
        <title>Mantenimiento de Extintores Profesional | Asesor Omar Garcia</title>
        <meta
          name="description"
          content="Servicios profesionales de mantenimiento, recarga, inspección y venta de extintores en Ciudad de México. Cumplimiento de normativas oficiales. Cotización gratuita."
        />
        <meta
          name="keywords"
          content="mantenimiento extintores, recarga extintores, inspección extintores, venta extintores, seguridad contra incendios, CDMX"
        />
        <link rel="canonical" href="https://extintoresgarcia.mx" />
      </Helmet>

      <div className="min-h-screen">
        <Header />
        <main>
          <Hero />
          <Services />
          <WhyChooseUs />
          <About />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  );
};

export default Index;
