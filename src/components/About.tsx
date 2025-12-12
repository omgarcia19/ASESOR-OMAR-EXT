import { CheckCircle, Award, BookOpen, Shield } from "lucide-react";

const About = () => {
  const credentials = [
    "Ingeniero en Seguridad Industrial",
    "Certificación en Protección Civil",
    "Especialista en Normativas NOM",
    "Instructor certificado STPS",
  ];

  return (
    <section id="nosotros" className="section-padding bg-background relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-fire-orange/5 rounded-full blur-3xl -translate-y-1/2 -translate-x-1/2" />

      <div className="container-custom relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image/Visual Side */}
          <div className="relative order-2 lg:order-1">
            <div className="relative max-w-md mx-auto">
              {/* Main Card */}
              <div className="bg-gradient-to-br from-secondary to-slate-dark rounded-3xl p-8 lg:p-10 text-center shadow-medium">
                <div className="w-32 h-32 mx-auto mb-6 rounded-full gradient-fire flex items-center justify-center shadow-fire">
                  <Shield className="w-16 h-16 text-primary-foreground" />
                </div>
                <h3 className="font-heading text-2xl lg:text-3xl font-bold text-secondary-foreground mb-2">
                  Asesor Omar Garcia
                </h3>
                <p className="text-secondary-foreground/70 mb-6">
                  Ingeniero en Seguridad Industrial
                </p>

                {/* Credentials */}
                <div className="space-y-3 text-left">
                  {credentials.map((credential, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-3 bg-secondary-foreground/10 rounded-lg p-3"
                    >
                      <CheckCircle className="w-5 h-5 text-fire-orange flex-shrink-0" />
                      <span className="text-sm text-secondary-foreground/90">
                        {credential}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Floating Elements */}
              <div className="absolute -top-6 -right-6 bg-card p-4 rounded-xl shadow-medium animate-float">
                <Award className="w-8 h-8 text-primary" />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-card p-4 rounded-xl shadow-medium animate-float" style={{ animationDelay: "1.5s" }}>
                <BookOpen className="w-8 h-8 text-fire-orange" />
              </div>
            </div>
          </div>

          {/* Content Side */}
          <div className="order-1 lg:order-2">
            <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-semibold mb-4">
              Sobre Nosotros
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6">
              Profesionalismo y{" "}
              <span className="text-gradient-fire">Experiencia</span> a Tu Servicio
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Soy Asesor Omar Garcia, profesional especializado en seguridad
                contra incendios con más de 15 años de experiencia brindando
                servicios de mantenimiento de extintores en México.
              </p>
              <p>
                Mi compromiso es ofrecer soluciones integrales que garanticen la
                protección de tu empresa, negocio u hogar. Trabajo bajo los más
                altos estándares de calidad y en estricto apego a las normas
                oficiales mexicanas.
              </p>
              <p>
                Cada servicio que realizamos está respaldado por nuestra
                experiencia técnica y un genuino interés por la seguridad de
                nuestros clientes. Tu tranquilidad es nuestra mayor satisfacción.
              </p>
            </div>

            {/* Values */}
            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="p-4 bg-muted rounded-xl">
                <p className="font-heading font-bold text-foreground text-lg">
                  Misión
                </p>
                <p className="text-sm text-muted-foreground mt-1">
                  Proteger vidas y patrimonio con servicios de excelencia.
                </p>
              </div>
              <div className="p-4 bg-muted rounded-xl">
                <p className="font-heading font-bold text-foreground text-lg">
                  Visión
                </p>
                <p className="text-sm text-muted-foreground mt-1">
                  Ser referente en seguridad contra incendios en la región.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
