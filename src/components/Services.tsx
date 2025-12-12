import { 
  Wrench, 
  RefreshCw, 
  ClipboardCheck, 
  ShoppingBag, 
  Droplets, 
  GraduationCap,
  ArrowRight
} from "lucide-react";
import { Button } from "@/components/ui/button";

const Services = () => {
  const services = [
    {
      icon: Wrench,
      title: "Mantenimiento Preventivo",
      description:
        "Inspección y mantenimiento regular para garantizar el óptimo funcionamiento de tus extintores según normativas.",
      features: ["Inspección visual", "Verificación de presión", "Limpieza externa"],
    },
    {
      icon: RefreshCw,
      title: "Recarga de Extintores",
      description:
        "Servicio profesional de recarga con agentes extintores de alta calidad certificados.",
      features: ["Polvo químico seco", "CO2", "Agua y espuma"],
    },
    {
      icon: ClipboardCheck,
      title: "Inspección y Certificación",
      description:
        "Verificamos que tus equipos cumplan con las normas oficiales mexicanas de seguridad.",
      features: ["NOM-002-STPS", "Dictamen técnico", "Etiquetado oficial"],
    },
    {
      icon: Droplets,
      title: "Prueba Hidrostática",
      description:
        "Evaluación de la integridad estructural del cilindro mediante pruebas de presión.",
      features: ["Certificado de prueba", "Cada 5 años", "Equipo especializado"],
    },
    {
      icon: ShoppingBag,
      title: "Venta de Extintores",
      description:
        "Amplia variedad de extintores nuevos para todo tipo de riesgos y necesidades.",
      features: ["Todas las capacidades", "Garantía incluida", "Instalación"],
    },
    {
      icon: GraduationCap,
      title: "Capacitación",
      description:
        "Entrenamiento para tu personal en el uso correcto de extintores y prevención de incendios.",
      features: ["Práctica con fuego real", "Constancia DC-3", "Grupos empresariales"],
    },
  ];

  return (
    <section id="servicios" className="section-padding bg-background relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      
      <div className="container-custom relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-semibold mb-4">
            Nuestros Servicios
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Soluciones Completas en{" "}
            <span className="text-gradient-fire">Seguridad Contra Incendios</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Ofrecemos un servicio integral para mantener tus equipos de protección
            contra incendios en óptimas condiciones.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="group bg-card rounded-2xl p-6 lg:p-8 shadow-soft hover:shadow-medium transition-all duration-300 hover:-translate-y-1 border border-border/50"
            >
              {/* Icon */}
              <div className="w-14 h-14 gradient-fire rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-fire">
                <service.icon className="w-7 h-7 text-primary-foreground" />
              </div>

              {/* Content */}
              <h3 className="font-heading text-xl font-bold text-foreground mb-3">
                {service.title}
              </h3>
              <p className="text-muted-foreground mb-5 leading-relaxed">
                {service.description}
              </p>

              {/* Features */}
              <ul className="space-y-2 mb-6">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-sm text-foreground/80">
                    <div className="w-1.5 h-1.5 rounded-full bg-fire-orange" />
                    {feature}
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <a
                href="#contacto"
                className="inline-flex items-center gap-2 text-primary font-semibold group-hover:gap-3 transition-all duration-300"
              >
                Solicitar servicio
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <p className="text-muted-foreground mb-6">
            ¿Necesitas un servicio personalizado? Contáctanos para una evaluación gratuita.
          </p>
          <Button variant="default" size="lg" asChild>
            <a href="#contacto">
              Obtener Cotización Gratuita
              <ArrowRight className="w-5 h-5 ml-2" />
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Services;
