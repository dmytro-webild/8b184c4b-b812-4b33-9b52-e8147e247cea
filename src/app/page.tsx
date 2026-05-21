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
        {
          name: "Servicios",
          id: "services",
        },
        {
          name: "Proceso",
          id: "process",
        },
        {
          name: "Precios",
          id: "pricing",
        },
      ]}
      brandName="AUXAI"
      button={{
        text: "Solicitar demo",
        href: "#contact",
      }}
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroCentered
      background={{
        variant: "sparkles-gradient",
      }}
      title="Marketing Automation That Actually Works"
      description="Streamline campaigns, nurture leads, and scale revenue without the complexity. AUXAI handles the repetitive work so your team focuses on strategy."
      avatars={[
        {
          src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3E1u0qZmBrQ7mvoVWL5Xhpsmn1h/uploaded-1779359132943-26c121mn.png",
          alt: "AUXAI Logo",
        },
        {
          src: "http://img.b2bpic.net/free-photo/ambitious-leader-works-office-infographics-reports-setting-objectives_482257-116840.jpg",
          alt: "Leader reviewing analytics",
        },
        {
          src: "http://img.b2bpic.net/free-photo/focused-woman-working-with-ai-chatbot-her-desktop-computer_482257-126438.jpg",
          alt: "Professional working with AI",
        },
        {
          src: "http://img.b2bpic.net/free-photo/financial-program-user-interface-pc-screen-home-office-desk_482257-118861.jpg",
          alt: "Software UI workspace",
        },
        {
          src: "http://img.b2bpic.net/free-photo/financial-software-ui-pc-screen-apartment-office-desk_482257-122945.jpg",
          alt: "Data analytics screen",
        },
      ]}
      buttons={[
        {
          text: "Start Your Free Trial",
          href: "#contact",
        },
      ]}
      marqueeItems={[
        {
          type: "text",
          text: "AI-Powered Efficiency",
        },
        {
          type: "text",
          text: "24/7 Lead Nurturing",
        },
        {
          type: "text",
          text: "Real-time Analytics",
        },
        {
          type: "text",
          text: "Seamless Integrations",
        },
        {
          type: "text",
          text: "Revenue Growth",
        },
      ]}
    />
  </div>

  <div id="problem" data-section="problem">
      <FeatureHoverPattern
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      features={[
        {
          icon: Clock,
          title: "Missed Opportunities",
          description: "Queries ignored outside hours go to your competition.",
        },
        {
          icon: CalendarDays,
          title: "Lost Bookings",
          description: "Manual scheduling creates friction in the booking funnel.",
        },
        {
          icon: RefreshCw,
          title: "Customer Churn",
          description: "Lack of automated follow-up loses repeat business.",
        },
      ]}
      title="What's costing your business money?"
      description="Identifying operational bottlenecks that hinder growth."
    />
  </div>

  <div id="services" data-section="services">
      <FeatureHoverPattern
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={true}
      features={[
        {
          icon: Zap,
          title: "Marketing Automation",
          description: "Intelligent lead nurturing and CRM workflows.",
        },
        {
          icon: Target,
          title: "Lead Capturing",
          description: "Paid advertising strategies focused on ROI.",
        },
        {
          icon: Globe,
          title: "Digital Experience",
          description: "High-conversion web design and maintenance.",
        },
      ]}
      title="Automated Marketing Solutions"
      description="Scalable systems built for your business."
    />
  </div>

  <div id="process" data-section="process">
      <FeatureHoverPattern
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      features={[
        {
          icon: ListChecks,
          title: "Diagnóstico",
          description: "Audit and strategy development.",
        },
        {
          icon: Settings,
          title: "Implementation",
          description: "Setup and workflow integration.",
        },
        {
          icon: TrendingUp,
          title: "Optimization",
          description: "Ongoing performance refinement.",
        },
      ]}
      title="Your Setup in 14 Days"
      description="A streamlined process to get you running."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardThree
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      metrics={[
        {
          id: "1",
          icon: Clock,
          title: "Response Speed",
          value: "3x Faster",
        },
        {
          id: "2",
          icon: CheckCircle,
          title: "Absence Reduction",
          value: "25%",
        },
        {
          id: "3",
          icon: TrendingUp,
          title: "Lead Quality",
          value: "Higher ROI",
        },
      ]}
      title="Measurable Results"
      description="Driving business growth through automation."
    />
  </div>

  <div id="pricing" data-section="pricing">
      <PricingCardNine
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      plans={[
        {
          id: "base",
          title: "Sistema Base",
          price: "€197",
          period: "/ mes",
          features: [
            "Chatbot 24/7",
            "CRM Básico",
            "Recordatorios",
          ],
          button: {
            text: "Contactar",
            href: "#contact",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/representation-user-experience-interface-design_23-2150169845.jpg",
          imageAlt: "tech dashboard dark mode",
        },
        {
          id: "pro",
          title: "Sistema Pro",
          price: "€447",
          period: "/ mes",
          features: [
            "Todo lo del Base",
            "Meta & Google Ads",
            "Landing Pages",
          ],
          button: {
            text: "Solicitar Demo",
            href: "#contact",
          },
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3E1u0qZmBrQ7mvoVWL5Xhpsmn1h/uploaded-1779359132943-26c121mn.png",
          imageAlt: "tech dashboard dark mode",
        },
        {
          id: "web",
          title: "Web Profesional",
          price: "€109",
          period: "/ mes",
          features: [
            "Diseño a medida",
            "SEO Optimizado",
            "Hosting",
          ],
          button: {
            text: "Contactar",
            href: "#contact",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/clock-icon-front-side_187299-39415.jpg",
          imageAlt: "tech dashboard dark mode",
        },
      ]}
      title="Transparent Pricing"
      description="Choose the best plan for your needs."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitMedia
      textboxLayout="split"
      useInvertedBackground={true}
      faqs={[
        {
          id: "1",
          title: "¿Qué pasa si el sistema no sabe responder?",
          content: "Transfiere la conversación a tu equipo.",
        },
        {
          id: "2",
          title: "¿Necesito cambiar mi CRM?",
          content: "No, se integra con la mayoría.",
        },
        {
          id: "3",
          title: "¿Qué carga de trabajo requiere?",
          content: "Menos de 15 minutos al día.",
        },
      ]}
      title="Frequently Asked Questions"
      description="Clear answers to help you get started."
      faqsAnimation="slide-up"
      imageSrc="http://img.b2bpic.net/free-photo/modern-equipped-computer-lab_23-2149241198.jpg"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplit
      useInvertedBackground={false}
      background={{
        variant: "sparkles-gradient",
      }}
      tag="Contacto"
      title="Agenda tu Demo Gratuita"
      description="En 30 minutos analizaremos tu negocio y cómo podemos ayudarte."
      imageSrc="http://img.b2bpic.net/free-photo/company-workspace-with-nobody-marketing-pie-charts-computer-monitors_482257-83196.jpg"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterSimple
      columns={[
        {
          title: "Empresa",
          items: [
            {
              label: "Sobre AUXAI",
              href: "#",
            },
            {
              label: "Servicios",
              href: "#services",
            },
          ],
        },
        {
          title: "Legal",
          items: [
            {
              label: "Privacidad",
              href: "#",
            },
            {
              label: "Términos",
              href: "#",
            },
          ],
        },
      ]}
      bottomLeftText="© 2025 AUXAI. Todos los derechos reservados."
      bottomRightText="hola@auxai.es"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
