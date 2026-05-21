"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import FeatureHoverPattern from '@/components/sections/feature/featureHoverPattern/FeatureHoverPattern';
import FooterSimple from '@/components/sections/footer/FooterSimple';
import HeroCentered from '@/components/sections/hero/HeroCentered';
import MetricCardThree from '@/components/sections/metrics/MetricCardThree';
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import PricingCardNine from '@/components/sections/pricing/PricingCardNine';
import { CalendarDays, CheckCircle, Clock, Globe, ListChecks, RefreshCw, Settings, Target, TrendingUp, Zap } from "lucide-react";

export default function LandingPage() {
  const email = "info@auxaistudio.com";

  return (
    <ThemeProvider
        defaultButtonVariant="elastic-effect"
        defaultTextAnimation="entrance-slide"
        borderRadius="pill"
        contentWidth="small"
        sizing="mediumSizeLargeTitles"
        background="none"
        cardStyle="gradient-radial"
        primaryButtonStyle="gradient"
        secondaryButtonStyle="layered"
        headingFontWeight="bold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingInline
      navItems={[
        { name: "Servicios", id: "services" },
        { name: "Proceso", id: "process" },
        { name: "Precios", id: "pricing" },
      ]}
      brandName="AUXAI"
      logoSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3E1u0qZmBrQ7mvoVWL5Xhpsmn1h/uploaded-1779359132943-26c121mn.png"
      button={{ text: "Solicitar demo", onClick: () => window.location.href = `mailto:${email}` }}
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroCentered
      background={{ variant: "sparkles-gradient" }}
      title="Automatización de Marketing que Realmente Funciona"
      description="Optimiza tus campañas, cultiva leads y escala tus ingresos sin complicaciones. AUXAI gestiona el trabajo repetitivo para que tu equipo se enfoque en la estrategia."
      avatars={[
        { src: "http://img.b2bpic.net/free-photo/ambitious-leader-works-office-infographics-reports-setting-objectives_482257-116840.jpg", alt: "Líder revisando análisis" },
        { src: "http://img.b2bpic.net/free-photo/focused-woman-working-with-ai-chatbot-her-desktop-computer_482257-126438.jpg", alt: "Profesional usando IA" },
        { src: "http://img.b2bpic.net/free-photo/financial-program-user-interface-pc-screen-home-office-desk_482257-118861.jpg", alt: "Interfaz de software" },
        { src: "http://img.b2bpic.net/free-photo/financial-software-ui-pc-screen-apartment-office-desk_482257-122945.jpg", alt: "Pantalla de análisis de datos" },
      ]}
      buttons={[{ text: "Comienza tu Prueba Gratis", onClick: () => window.location.href = `mailto:${email}` }]}
      marqueeItems={[
        { type: "text", text: "Eficiencia impulsada por IA" },
        { type: "text", text: "Captación de leads 24/7" },
        { type: "text", text: "Análisis en tiempo real" },
        { type: "text", text: "Integraciones fluidas" },
        { type: "text", text: "Crecimiento de ingresos" },
      ]}
    />
  </div>

  <div id="problem" data-section="problem">
      <FeatureHoverPattern
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      features={[
        { icon: Clock, title: "Oportunidades Perdidas", description: "Consultas ignoradas fuera del horario laboral pasan a tu competencia." },
        { icon: CalendarDays, title: "Reservas Perdidas", description: "La programación manual crea fricción en el embudo de ventas." },
        { icon: RefreshCw, title: "Fuga de Clientes", description: "La falta de seguimiento automatizado reduce las compras recurrentes." },
      ]}
      title="¿Qué le está costando dinero a tu negocio?"
      description="Identificamos los cuellos de botella operativos que frenan tu crecimiento."
    />
  </div>

  <div id="services" data-section="services">
      <FeatureHoverPattern
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={true}
      features={[
        { icon: Zap, title: "Automatización de Marketing", description: "Nutrición inteligente de leads y flujos de trabajo CRM." },
        { icon: Target, title: "Captación de Leads", description: "Estrategias de publicidad pagada centradas en el ROI." },
        { icon: Globe, title: "Experiencia Digital", description: "Diseño web de alta conversión y mantenimiento profesional." },
      ]}
      title="Soluciones de Marketing Automatizado"
      description="Sistemas escalables diseñados para escalar tu empresa."
    />
  </div>

  <div id="process" data-section="process">
      <FeatureHoverPattern
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      features={[
        { icon: ListChecks, title: "Diagnóstico", description: "Auditoría y desarrollo de estrategia personalizada." },
        { icon: Settings, title: "Implementación", description: "Configuración técnica e integración de flujos de trabajo." },
        { icon: TrendingUp, title: "Optimización", description: "Refinamiento continuo basado en métricas de rendimiento." },
      ]}
      title="Tu sistema funcionando en 14 días"
      description="Un proceso ágil para que empieces a crecer de inmediato."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardThree
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      metrics={[
        { id: "1", icon: Clock, title: "Velocidad de Respuesta", value: "3x Más Rápida" },
        { id: "2", icon: CheckCircle, title: "Reducción de Ausencias", value: "25%" },
        { id: "3", icon: TrendingUp, title: "Calidad de Leads", value: "Mayor ROI" },
      ]}
      title="Resultados Medibles"
      description="Impulsamos el crecimiento empresarial mediante la automatización inteligente."
    />
  </div>

  <div id="pricing" data-section="pricing">
      <PricingCardNine
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      plans={[
        {
          id: "base", title: "Sistema Base", price: "€187", period: "/ mes (+477€ Setup)",          features: ["Chatbot 24/7", "CRM Básico", "Sistema de Recordatorios", "Reportes Mensuales"],
          button: { text: "Contactar", onClick: () => window.location.href = `mailto:${email}` },
          imageSrc: "https://img.freepik.com/free-vector/ai-automation-concept-illustration_114360-15494.jpg",          imageAlt: "Ilustración de sistema base"
        },
        {
          id: "pro", title: "Sistema Pro", price: "€377", period: "/ mes (+527€ Setup)",          features: ["Todo del plan Base", "Meta & Google Ads", "Landing Pages de Venta", "Email Marketing"],
          button: { text: "Solicitar Demo", onClick: () => window.location.href = `mailto:${email}` },
          imageSrc: "https://img.freepik.com/free-vector/digital-marketing-strategy-concept-illustration_114360-1378.jpg",          imageAlt: "Ilustración de marketing profesional"
        },
        {
          id: "web", title: "Web Profesional", price: "€279", period: "/ pago único (+109€ al mes)",          features: ["Diseño 100% a medida", "SEO Optimizado", "Hosting incluido", "Mantenimiento 3 meses"],
          button: { text: "Contactar", onClick: () => window.location.href = `mailto:${email}` },
          imageSrc: "https://img.freepik.com/free-vector/web-development-concept-design_114360-1232.jpg",          imageAlt: "Ilustración de desarrollo web"
        },
      ]}
      title="Planes Transparentes"
      description="Elige la opción que mejor se adapte al crecimiento de tu empresa. Nuestro plan Pro es el más elegido por negocios que buscan escalar rápido."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitMedia
      textboxLayout="split"
      useInvertedBackground={true}
      faqs={[
        { id: "1", title: "¿Qué pasa si el sistema recibe una consulta compleja?", content: "El sistema transfiere automáticamente la conversación a tu equipo de atención humana." },
        { id: "2", title: "¿Necesito cambiar mi CRM actual?", content: "No, AUXAI está diseñado para integrarse perfectamente con las herramientas que ya utilizas." },
        { id: "3", title: "¿Cuánta dedicación requiere por mi parte?", content: "Solo necesitas dedicar 15 minutos al día para revisar los reportes y leads calificados." },
      ]}
      title="Preguntas Frecuentes"
      description="Aquí tienes las respuestas a las dudas más comunes sobre nuestro sistema."
      faqsAnimation="slide-up"
      imageSrc="http://img.b2bpic.net/free-photo/modern-equipped-computer-lab_23-2149241198.jpg"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplit
      useInvertedBackground={false}
      background={{ variant: "sparkles-gradient" }}
      tag="Contacto"
      title="Agenda tu Demo Gratuita"
      description="Dediquemos 30 minutos a analizar cómo la automatización puede transformar tus resultados este mes."
      imageSrc="http://img.b2bpic.net/free-photo/company-workspace-with-nobody-marketing-pie-charts-computer-monitors_482257-83196.jpg"
      mediaAnimation="slide-up"
      onSubmit={(e) => window.location.href = `mailto:${email}`}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterSimple
      columns={[
        { title: "Empresa", items: [{ label: "Sobre AUXAI", href: "#" }, { label: "Servicios", href: "#services" }] },
        { title: "Legal", items: [{ label: "Política de Privacidad", href: "#" }, { label: "Términos y Condiciones", href: "#" }] },
      ]}
      bottomLeftText="© 2025 AUXAI. Todos los derechos reservados."
      bottomRightText={email}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}