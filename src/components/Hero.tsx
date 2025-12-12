import { Button } from "@/components/ui/button";
import { Shield, CheckCircle, ArrowRight } from "lucide-react";

const Hero = () => {
  const benefits = [
    "Servicio certificado y profesional",
    "Cumplimiento de normativas oficiales",
    "Atención inmediata 24/7",
  ];

  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center gradient-hero overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-fire-red rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-fire-orange rounded-full blur-3xl" />
      </div>

      {/* Grid Pattern Overlay */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: "50px 50px",
        }}
      />

      <div className="container-custom relative z-10 pt-24 pb-16">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Content */}
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/20 rounded-full mb-6 animate-fade-in">
              <Shield className="w-4 h-4 text-fire-orange" />
              <span className="text-sm font-medium text-primary-foreground/90">
                Protección Profesional Contra Incendios
              </span>
            </div>

            <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold text-primary-foreground leading-tight mb-6 animate-slide-up">
              Mantenimiento de{" "}
              <span className="text-gradient-fire">Extintores</span>{" "}
              Profesional
            </h1>

            <p className="text-lg sm:text-xl text-primary-foreground/70 mb-8 max-w-xl mx-auto lg:mx-0 animate-slide-up" style={{ animationDelay: "0.1s" }}>
              Garantizamos la seguridad de tu empresa, industria u hogar con
              servicios especializados de mantenimiento, recarga e inspección de
              extintores.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-10 animate-slide-up" style={{ animationDelay: "0.2s" }}>
              <Button variant="hero" size="lg" asChild>
                <a href="#contacto" className="group">
                  Solicitar Cotización
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </a>
              </Button>
              <Button variant="hero-outline" size="lg" asChild>
                <a href="#servicios">Conocer Servicios</a>
              </Button>
            </div>

            {/* Benefits List */}
            <div className="space-y-3 animate-slide-up" style={{ animationDelay: "0.3s" }}>
              {benefits.map((benefit, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 justify-center lg:justify-start"
                >
                  <CheckCircle className="w-5 h-5 text-fire-orange flex-shrink-0" />
                  <span className="text-primary-foreground/80">{benefit}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Hero Image/Graphic */}
          <div className="relative hidden lg:block animate-fade-in" style={{ animationDelay: "0.4s" }}>
            <div className="relative">
              {/* Main Circle */}
              <div className="w-96 h-96 mx-auto relative">
                <div className="absolute inset-0 gradient-fire rounded-full opacity-20 animate-pulse-slow" />
                <div className="absolute inset-4 bg-slate-dark/50 rounded-full backdrop-blur-sm border border-primary-foreground/10" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <Shield className="w-40 h-40 text-fire-orange animate-float" />
                </div>
              </div>

              {/* Floating Stats */}
              <div className="absolute -top-4 -right-4 bg-card p-4 rounded-xl shadow-medium animate-float" style={{ animationDelay: "0.5s" }}>
                <p className="text-3xl font-heading font-bold text-primary">15+</p>
                <p className="text-sm text-muted-foreground">Años de Experiencia</p>
              </div>

              <div className="absolute -bottom-4 -left-4 bg-card p-4 rounded-xl shadow-medium animate-float" style={{ animationDelay: "1s" }}>
                <p className="text-3xl font-heading font-bold text-primary">1000+</p>
                <p className="text-sm text-muted-foreground">Clientes Satisfechos</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg
          viewBox="0 0 1440 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-auto"
        >
          <path
            d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z"
            fill="hsl(var(--background))"
          />
        </svg>
      </div>
    </section>
  );
};

export default Hero;
