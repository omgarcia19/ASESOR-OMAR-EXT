import { Shield, Phone, Mail, MapPin } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: "Inicio", href: "#inicio" },
    { name: "Servicios", href: "#servicios" },
    { name: "Nosotros", href: "#nosotros" },
    { name: "Contacto", href: "#contacto" },
  ];

  const services = [
    "Mantenimiento Preventivo",
    "Recarga de Extintores",
    "Inspección y Certificación",
    "Prueba Hidrostática",
    "Venta de Extintores",
    "Capacitación",
  ];

  return (
    <footer className="bg-secondary text-secondary-foreground">
      {/* Main Footer */}
      <div className="container-custom py-12 lg:py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <a href="#inicio" className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 gradient-fire rounded-xl flex items-center justify-center shadow-fire">
                <Shield className="w-7 h-7 text-primary-foreground" />
              </div>
              <div>
                <p className="font-heading font-bold text-lg">ING. Omar García</p>
                <p className="text-xs text-secondary-foreground/70">
                  Servicios de Extintores
                </p>
              </div>
            </a>
            <p className="text-secondary-foreground/70 text-sm leading-relaxed mb-4">
              Servicio profesional especializado en mantenimiento, recarga e
              inspección de extintores. Tu seguridad es nuestra prioridad.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-bold text-lg mb-4">
              Enlaces Rápidos
            </h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-secondary-foreground/70 hover:text-fire-orange transition-colors duration-200"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-heading font-bold text-lg mb-4">
              Nuestros Servicios
            </h4>
            <ul className="space-y-2">
              {services.map((service) => (
                <li key={service}>
                  <a
                    href="#servicios"
                    className="text-secondary-foreground/70 hover:text-fire-orange transition-colors duration-200 text-sm"
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading font-bold text-lg mb-4">Contacto</h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="tel:+521234567890"
                  className="flex items-center gap-3 text-secondary-foreground/70 hover:text-fire-orange transition-colors duration-200"
                >
                  <Phone className="w-4 h-4 flex-shrink-0" />
                  <span>+52 123 456 7890</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:contacto@extintoresgarcia.mx"
                  className="flex items-center gap-3 text-secondary-foreground/70 hover:text-fire-orange transition-colors duration-200"
                >
                  <Mail className="w-4 h-4 flex-shrink-0" />
                  <span className="text-sm">contacto@extintoresgarcia.mx</span>
                </a>
              </li>
              <li className="flex items-start gap-3 text-secondary-foreground/70">
                <MapPin className="w-4 h-4 flex-shrink-0 mt-0.5" />
                <span className="text-sm">Ciudad de México y área metropolitana</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-secondary-foreground/10">
        <div className="container-custom py-6">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-sm text-secondary-foreground/60 text-center sm:text-left">
              © {currentYear} ING. Omar García - Servicios de Extintores. Todos los
              derechos reservados.
            </p>
            <p className="text-sm text-secondary-foreground/60">
              Hecho con profesionalismo en México 🇲🇽
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
