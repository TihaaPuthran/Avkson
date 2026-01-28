import { Link } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Beaker, 
  Settings, 
  Palette, 
  Scale, 
  FlaskConical, 
  Headphones,
  CheckCircle,
  ArrowRight
} from "lucide-react";

const services = [
  {
    icon: FlaskConical,
    title: "Formulation Development",
    description: "Our technical team collaborates with your formulation experts to develop optimized coating formulations that meet your specific product requirements and regulatory standards.",
    features: [
      "Product-specific coating development",
      "Stability optimization",
      "Release profile customization",
      "Regulatory compliance guidance",
    ],
  },
  {
    icon: Settings,
    title: "On-Site Coating Trials",
    description: "We provide hands-on support with coating trials at your facility, helping optimize AVCOAT™ performance and efficiency with your specific equipment and conditions.",
    features: [
      "Equipment setup assistance",
      "Process parameter optimization",
      "Real-time troubleshooting",
      "Performance evaluation",
    ],
  },
  {
    icon: Scale,
    title: "Scale-Up Support",
    description: "Extensive knowledge and experience in scale-up from lab to manufacturing. We ensure smooth transition from development to commercial production.",
    features: [
      "Lab to pilot scale transition",
      "Pilot to production scale-up",
      "Process validation support",
      "Batch consistency assurance",
    ],
  },
  {
    icon: Palette,
    title: "Color Matching Services",
    description: "Precise color matching of existing coating systems with assured batch-to-batch color consistency. We can match or create any desired color for your products.",
    features: [
      "Existing product color matching",
      "Custom color development",
      "Color stability testing",
      "Batch consistency verification",
    ],
  },
  {
    icon: Beaker,
    title: "Custom Solution Development",
    description: "When you need something unique, our application experts collaborate with you to develop customized formulations that optimize performance while meeting all requirements.",
    features: [
      "Unique product requirements",
      "Specialized coating applications",
      "Novel release profiles",
      "Custom excipient blends",
    ],
  },
  {
    icon: Headphones,
    title: "Problem Solving & Support",
    description: "Our technical team is available to assist with production issues, process optimization, and any challenges you face with coating operations.",
    features: [
      "Process troubleshooting",
      "Defect analysis and solutions",
      "Efficiency improvements",
      "Ongoing technical consultation",
    ],
  },
];

const TechnicalSupport = () => {
  return (
    <Layout>
      {/* Page header */}
      <section className="bg-secondary/30 py-16 lg:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Technical Support
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Our main technical expertise and extensive knowledge in tablet and controlled release 
              tablet coating enables us to support our customers in optimizing AVCOAT™ performance 
              and efficiency.
            </p>
          </div>
        </div>
      </section>

      {/* Overview */}
      <section className="py-16 lg:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-6">
              Your Solution Partner
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              At AVKSON Lifescience, we don't just sell products – we provide complete solutions. 
              Our team of technical experts is ready to work alongside your formulation and 
              production teams to create unique solutions tailored to your specific needs. From 
              initial formulation development to commercial scale production, we're with you 
              every step of the way.
            </p>
          </div>

          {/* Services grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <Card key={index} className="h-full border-border/50 hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                    <service.icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-xl">{service.title}</CardTitle>
                  <CardDescription className="text-sm leading-relaxed">
                    {service.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {service.features.map((feature, fIndex) => (
                      <li key={fIndex} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <CheckCircle className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Process section */}
      <section className="py-16 lg:py-24 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              How We Work Together
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Our collaborative approach ensures successful implementation of coating solutions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {[
              { step: "01", title: "Consultation", description: "Discuss your requirements and challenges with our technical team" },
              { step: "02", title: "Evaluation", description: "Analyze your specifications and recommend optimal solutions" },
              { step: "03", title: "Development", description: "Develop and test customized formulations for your needs" },
              { step: "04", title: "Implementation", description: "Support scale-up and commercial production implementation" },
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="h-16 w-16 rounded-full bg-primary text-primary-foreground flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                  {item.step}
                </div>
                <h3 className="font-semibold text-foreground mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 lg:py-24 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6">
            Ready to Get Technical Support?
          </h2>
          <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
            Whether you need formulation development, on-site trials, or custom solutions, 
            our technical team is ready to assist you.
          </p>
          <Button asChild size="lg" variant="secondary">
            <Link to="/contact">
              Contact Our Technical Team
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>
    </Layout>
  );
};

export default TechnicalSupport;
