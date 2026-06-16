import AboutMediaOverlay from '@/components/sections/about/AboutMediaOverlay';
import ContactCta from '@/components/sections/contact/ContactCta';
import FeaturesBorderGlow from '@/components/sections/features/FeaturesBorderGlow';
import FeaturesImageBento from '@/components/sections/features/FeaturesImageBento';
import HeroSplitMediaGrid from '@/components/sections/hero/HeroSplitMediaGrid';
import MetricsIconCards from '@/components/sections/metrics/MetricsIconCards';
import PricingLayeredCards from '@/components/sections/pricing/PricingLayeredCards';
import TestimonialQuoteCards from '@/components/sections/testimonial/TestimonialQuoteCards';
import { Award, CheckCircle, Cloud, Shield, Star, Zap } from "lucide-react";
import SectionErrorBoundary from "@/components/ui/SectionErrorBoundary";

export default function HomePage() {
  return (
    <>
  <div id="hero" data-section="hero">
    <SectionErrorBoundary name="hero">
          <HeroSplitMediaGrid
      tag="Innovative Tech"
      title="Avantis: Defining the Future"
      description="Experience the next evolution of digital performance with Avantis. Engineered for scale, speed, and precision."
      primaryButton={{
        text: "Get Started",
        href: "#contact",
      }}
      secondaryButton={{
        text: "Learn More",
        href: "#about",
      }}
      items={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/abstract-geometric-background-with-futuristic-design_1048-5529.jpg",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/thoughtful-software-developer-thinking-ways-upgrade-encryption-program-pensive-network-engineer-reflecting-failed-data-processing-operation-security-system-unknown-breach_482257-43029.jpg",
        },
      ]}
    />
    </SectionErrorBoundary>
  </div>

  <div id="about" data-section="about">
    <SectionErrorBoundary name="about">
          <AboutMediaOverlay
      tag="Our Mission"
      title="Unrivaled Vision"
      description="Avantis combines advanced architecture with intuitive design to empower businesses globally. We don't just follow industry standards—we create them."
      imageSrc="http://img.b2bpic.net/free-photo/cosmic-background-with-dark-light-blue-laser-lights-perfect-digital-wallpaper_181624-23690.jpg"
    />
    </SectionErrorBoundary>
  </div>

  <div id="features" data-section="features">
    <SectionErrorBoundary name="features">
          <FeaturesBorderGlow
      tag="Our Capabilities"
      title="Advanced Engineering"
      description="Built for high performance and seamless integration across your entire digital stack."
      features={[
        {
          icon: Zap,
          title: "Ultra Performance",
          description: "Optimized algorithms for maximum efficiency.",
        },
        {
          icon: Shield,
          title: "Enterprise Security",
          description: "Military-grade encryption for all your data.",
        },
        {
          icon: Cloud,
          title: "Global Scaling",
          description: "Effortless deployment across any region.",
        },
      ]}
    />
    </SectionErrorBoundary>
  </div>

  <div id="products" data-section="products">
    <SectionErrorBoundary name="products">
          <FeaturesImageBento
      tag="Product Suite"
      title="Avantis Ecosystem"
      description="A comprehensive suite of tools built for modern developers and companies."
      items={[
        {
          title: "Core Analytics",
          description: "Deep insights.",
          imageSrc: "http://img.b2bpic.net/free-photo/3d-rendering-blockchain-technology_23-2151480171.jpg",
        },
        {
          title: "Cloud Hub",
          description: "Manage resources.",
          imageSrc: "http://img.b2bpic.net/free-photo/cloud-file-sharing-banner-background_53876-108507.jpg",
        },
        {
          title: "Dev Tools",
          description: "Build faster.",
          imageSrc: "http://img.b2bpic.net/free-photo/software-engineer-writes-complex-binary-code-scripts-computer_482257-83077.jpg",
        },
        {
          title: "AI Engine",
          description: "Automated growth.",
          imageSrc: "http://img.b2bpic.net/free-photo/3d-modern-background-with-flowing-particles_1048-16341.jpg",
        },
        {
          title: "Security Suite",
          description: "Stay protected.",
          imageSrc: "http://img.b2bpic.net/free-photo/lock-icon-front-side_187299-39511.jpg",
        },
        {
          title: "API Gateway",
          description: "Connect seamless.",
          imageSrc: "http://img.b2bpic.net/free-photo/server-room-computer-scientists-using-ai-review-infrastructure-diagnostics_482257-129873.jpg",
        },
        {
          title: "Global CDN",
          description: "Faster delivery.",
          imageSrc: "http://img.b2bpic.net/free-photo/futuristic-view-high-tech-earth-planet_23-2151100409.jpg",
        },
      ]}
    />
    </SectionErrorBoundary>
  </div>

  <div id="pricing" data-section="pricing">
    <SectionErrorBoundary name="pricing">
          <PricingLayeredCards
      tag="Pricing"
      title="Scaled for Growth"
      description="Plans that match your business velocity."
      plans={[
        {
          tag: "Starter",
          price: "$49/mo",
          description: "For small teams.",
          primaryButton: {
            text: "Buy",
            href: "#",
          },
          features: [
            "Basic Analytics",
            "Community Support",
            "API Access",
          ],
        },
        {
          tag: "Pro",
          price: "$199/mo",
          description: "For growing businesses.",
          primaryButton: {
            text: "Buy",
            href: "#",
          },
          features: [
            "Advanced Analytics",
            "Priority Support",
            "Unlimited Data",
          ],
        },
        {
          tag: "Enterprise",
          price: "Custom",
          description: "For large organizations.",
          primaryButton: {
            text: "Contact",
            href: "#",
          },
          features: [
            "Full Customization",
            "24/7 Dedicated Support",
            "SLA Included",
          ],
        },
      ]}
    />
    </SectionErrorBoundary>
  </div>

  <div id="metrics" data-section="metrics">
    <SectionErrorBoundary name="metrics">
          <MetricsIconCards
      tag="Our Impact"
      title="Measurable Results"
      description="Numbers that define our performance."
      metrics={[
        {
          icon: Award,
          title: "Satisfied Clients",
          value: "500+",
        },
        {
          icon: Star,
          title: "Uptime Rate",
          value: "99.9%",
        },
        {
          icon: CheckCircle,
          title: "Deployments",
          value: "1M+",
        },
      ]}
    />
    </SectionErrorBoundary>
  </div>

  <div id="testimonials" data-section="testimonials">
    <SectionErrorBoundary name="testimonials">
          <TestimonialQuoteCards
      tag="Testimonials"
      title="What They Say"
      description="Trusted by industry leaders."
      testimonials={[
        {
          name: "Alex R.",
          role: "CTO",
          quote: "Avantis changed our development process entirely.",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-successful-grey-haired-female-ceo-smiling-content-experienced-beautiful-businesswoman-posing-office-room-business-company-appearance-expression-concept_74855-11905.jpg",
        },
        {
          name: "Sarah K.",
          role: "PM",
          quote: "Reliable, fast, and extremely easy to use.",
          imageSrc: "http://img.b2bpic.net/free-photo/chief-executive-officer-working-laptop-with-determined-look-camera_1098-19200.jpg",
        },
        {
          name: "John D.",
          role: "Dev",
          quote: "Best platform I've worked with in years.",
          imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-smiley-man-posing_23-2149271087.jpg",
        },
        {
          name: "Maria L.",
          role: "CEO",
          quote: "Exceeded all expectations in terms of scaling.",
          imageSrc: "http://img.b2bpic.net/free-photo/business-finance-employment-female-successful-entrepreneurs-concept-professional-confident-asian-real-estate-broker-drinking-coffee-carry-laptop-her-way-client_1258-59115.jpg",
        },
        {
          name: "Chris P.",
          role: "Lead",
          quote: "Top-tier service and incredible documentation.",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-outdoors-business-man-smiles_23-2148763856.jpg",
        },
      ]}
    />
    </SectionErrorBoundary>
  </div>

  <div id="contact" data-section="contact">
    <SectionErrorBoundary name="contact">
          <ContactCta
      tag="Ready to Start?"
      text="Join the Avantis revolution today."
      primaryButton={{
        text: "Contact Sales",
        href: "#",
      }}
      secondaryButton={{
        text: "Documentation",
        href: "#",
      }}
    />
    </SectionErrorBoundary>
  </div>
    </>
  );
}
