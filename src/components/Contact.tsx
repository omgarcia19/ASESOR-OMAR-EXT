import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  Send,
  MessageCircle
} from "lucide-react";

const Contact = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    const form = e.target as HTMLFormElement;
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());

    try {
      const response = await fetch("https://hook.us2.make.com/d52f7xnn94tfv85imsa69l29ba4wjwqb", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        toast({
          title: "¡Mensaje enviado!",
          description: "Nos pondremos en contacto contigo pronto.",
        });
        form.reset();
      } else {
        toast({
          title: "Error al enviar",
          description: "Intenta nuevamente más tarde.",
          variant: "destructive",
        });
      }
    } catch (error) {
      toast({
        title: "Error de conexión",
        description: "No se pudo enviar el mensaje.",
        variant: "destructive",
      });
    }
    setIsSubmitting(false);
  };

  const contactInfo = [
    {
      icon: Phone,
      title: "Teléfono",
      value: "220 166 4506",
      href: "tel:+522201664506",
    },
    {
      icon: MessageCircle,
      title: "WhatsApp",
      value: "55 5462 0712",
      href: "https://wa.me/5215554620712",
    },
    {
      icon: Mail,
      title: "Email",
      value: "omarvill19@gmail.com",
      href: "mailto:omarvill19@gmail.com",
    },
    {
      icon: MapPin,
      title: "Ubicación",
      value: "Ciudad de México y área metropolitana",
      href: "#",
    },
    {
      icon: Clock,
      title: "Horario",
      value: "Lun - Sáb: 8:00 - 18:00",
      href: "#",
    },
  ];

  return (
    <section id="contacto" className="section-padding bg-smoke-light relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-fire-orange/5 rounded-full blur-3xl" />

      <div className="container-custom relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-semibold mb-4">
            Contáctanos
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Solicita Tu{" "}
            <span className="text-gradient-fire">Cotización Gratuita</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Estamos listos para atenderte. Contáctanos y recibe asesoría
            personalizada sin compromiso.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Contact Info */}
          <div className="lg:col-span-2 space-y-4">
            {contactInfo.map((info, index) => (
              <a
                key={index}
                href={info.href}
                className="flex items-start gap-4 p-4 bg-card rounded-xl shadow-soft hover:shadow-medium transition-all duration-300 hover:-translate-y-0.5 border border-border/50 group"
              >
                <div className="w-12 h-12 gradient-fire rounded-lg flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                  <info.icon className="w-5 h-5 text-primary-foreground" />
                </div>
                <div>
                  <p className="font-heading font-semibold text-foreground">
                    {info.title}
                  </p>
                  <p className="text-muted-foreground">{info.value}</p>
                </div>
              </a>
            ))}

            {/* WhatsApp CTA */}
            <Button
              variant="hero"
              size="lg"
              className="w-full mt-6"
              asChild
            >
              <a
                href="https://wa.me/5215554620712?text=Hola,%20me%20interesa%20información%20sobre%20sus%20servicios%20de%20extintores"
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="w-5 h-5" />
                Escribir por WhatsApp
              </a>
            </Button>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-3">
            <form
              onSubmit={handleSubmit}
              className="bg-card rounded-2xl p-6 lg:p-8 shadow-medium border border-border/50"
            >
              <h3 className="font-heading text-xl font-bold text-foreground mb-6">
                Envíanos un mensaje
              </h3>

              <div className="grid sm:grid-cols-2 gap-4 mb-4">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-foreground mb-2"
                  >
                    Nombre completo *
                  </label>
                  <Input
                    id="name"
                    name="name"
                    required
                    placeholder="Tu nombre"
                    className="h-12"
                  />
                </div>
                <div>
                  <label
                    htmlFor="phone"
                    className="block text-sm font-medium text-foreground mb-2"
                  >
                    Teléfono *
                  </label>
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    required
                    placeholder="(55) 1234-5678"
                    className="h-12"
                  />
                </div>
              </div>

              <div className="mb-4">
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-foreground mb-2"
                >
                  Correo electrónico *
                </label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  required
                  placeholder="tu@email.com"
                  className="h-12"
                />
              </div>

              <div className="mb-4">
                <label
                  htmlFor="service"
                  className="block text-sm font-medium text-foreground mb-2"
                >
                  Servicio de interés
                </label>
                <select
                  id="service"
                  name="service"
                  className="w-full h-12 px-3 rounded-lg border border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                >
                  <option value="">Selecciona un servicio</option>
                  <option value="mantenimiento">Mantenimiento Preventivo</option>
                  <option value="recarga">Recarga de Extintores</option>
                  <option value="inspeccion">Inspección y Certificación</option>
                  <option value="hidrostatica">Prueba Hidrostática</option>
                  <option value="venta">Venta de Extintores</option>
                  <option value="capacitacion">Capacitación</option>
                  <option value="otro">Otro</option>
                </select>
              </div>

              <div className="mb-6">
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-foreground mb-2"
                >
                  Mensaje *
                </label>
                <Textarea
                  id="message"
                  name="message"
                  required
                  placeholder="Cuéntanos sobre tus necesidades..."
                  rows={4}
                  className="resize-none"
                />
              </div>

              <Button
                type="submit"
                variant="hero"
                size="lg"
                className="w-full"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  "Enviando..."
                ) : (
                  <>
                    Enviar Mensaje
                    <Send className="w-5 h-5 ml-2" />
                  </>
                )}
              </Button>

              <p className="text-xs text-muted-foreground text-center mt-4">
                Al enviar este formulario, aceptas ser contactado por nuestro equipo.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
