import { Award, Clock, Users, ShieldCheck, Truck, HeadphonesIcon } from "lucide-react";

const WhyChooseUs = () => {
  const features = [
    {
      icon: Award,
      title: "Certificación Oficial",
      description: "Personal capacitado y certificado bajo normas mexicanas NOM.",
    },
    {
      icon: Clock,
      title: "Respuesta Inmediata",
      description: "Atención de emergencias las 24 horas, los 7 días de la semana.",
    },
    {
      icon: Users,
      title: "15+ Años de Experiencia",
      description: "Amplia trayectoria atendiendo empresas e industrias.",
    },
    {
      icon: ShieldCheck,
      title: "Garantía Total",
      description: "Respaldamos todos nuestros servicios con garantía por escrito.",
    },
    {
      icon: Truck,
      title: "Servicio a Domicilio",
      description: "Nos trasladamos a tu ubicación para mayor comodidad.",
    },
    {
      icon: HeadphonesIcon,
      title: "Asesoría Gratuita",
      description: "Te orientamos sobre el equipo ideal para tu espacio.",
    },
  ];

  return (
    <section className="section-padding bg-smoke-light relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-50">
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-primary/5 rounded-full blur-3xl" />
      </div>

      <div className="container-custom relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Content */}
          <div>
            <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-semibold mb-4">
              ¿Por Qué Elegirnos?
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6">
              Tu Seguridad es Nuestra{" "}
              <span className="text-gradient-fire">Prioridad</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Con más de 15 años de experiencia en el mercado, nos hemos
              consolidado como la opción más confiable en servicios de
              mantenimiento de extintores en la región. Nuestra misión es
              garantizar que cada equipo funcione perfectamente cuando más lo
              necesites.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6">
              <div className="text-center p-4 bg-card rounded-xl shadow-soft">
                <p className="text-3xl lg:text-4xl font-heading font-bold text-primary">
                  1000+
                </p>
                <p className="text-sm text-muted-foreground mt-1">
                  Clientes Atendidos
                </p>
              </div>
              <div className="text-center p-4 bg-card rounded-xl shadow-soft">
                <p className="text-3xl lg:text-4xl font-heading font-bold text-primary">
                  5000+
                </p>
                <p className="text-sm text-muted-foreground mt-1">
                  Extintores Servidos
                </p>
              </div>
              <div className="text-center p-4 bg-card rounded-xl shadow-soft">
                <p className="text-3xl lg:text-4xl font-heading font-bold text-primary">
                  100%
                </p>
                <p className="text-sm text-muted-foreground mt-1">
                  Satisfacción
                </p>
              </div>
            </div>
          </div>

          {/* Features Grid */}
          <div className="grid sm:grid-cols-2 gap-4">
            {features.map((feature, index) => (
              <div
                key={index}
                className="group p-5 bg-card rounded-xl shadow-soft hover:shadow-medium transition-all duration-300 hover:-translate-y-1 border border-border/50"
              >
                <div className="w-12 h-12 gradient-fire rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <feature.icon className="w-6 h-6 text-primary-foreground" />
                </div>
                <h3 className="font-heading font-bold text-foreground mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
