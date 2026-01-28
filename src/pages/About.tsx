import Layout from "@/components/layout/Layout";
import { Card, CardContent } from "@/components/ui/card";
import { Target, Eye, Users, Lightbulb, Award, Globe } from "lucide-react";

const values = [
  {
    icon: Award,
    title: "Quality",
    description: "Uncompromising commitment to product quality and consistency in every batch.",
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    description: "Continuous research and development to create cutting-edge coating solutions.",
  },
  {
    icon: Users,
    title: "Customer Focus",
    description: "Building lasting partnerships through exceptional service and support.",
  },
  {
    icon: Globe,
    title: "Commitment",
    description: "Dedicated to sustainable practices and industry best standards.",
  },
];

const About = () => {
  return (
    <Layout>
      {/* Page header */}
      <section className="bg-secondary/30 py-16 lg:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              About AVKSON Lifescience
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              A trusted name in pharmaceutical coating systems and functional excipients, 
              serving the pharmaceutical, nutraceutical, and ayurvedic industries with 
              innovation, quality, and commitment.
            </p>
          </div>
        </div>
      </section>

      {/* Company overview */}
      <section className="py-16 lg:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-6">Who We Are</h2>
              <div className="prose prose-lg text-muted-foreground">
                <p className="leading-relaxed mb-4">
                  AVKSON Lifescience is a leading manufacturer specializing in the design, 
                  development, and technical support of advanced tablet coating systems, 
                  modified release technologies, and functional excipients.
                </p>
                <p className="leading-relaxed mb-4">
                  We serve the pharmaceutical, ayurvedic, nutraceutical, and health supplement 
                  industries with our comprehensive range of AVCOAT™ products. Our commitment 
                  is to provide outstanding quality products, innovative solutions, and 
                  unmatched technical support to help our customers succeed.
                </p>
                <p className="leading-relaxed">
                  As an ISO 9001:2015 certified company, we maintain rigorous quality 
                  standards throughout our manufacturing processes. Our state-of-the-art 
                  facility in Roorkee, Uttarakhand, is equipped with modern machinery and 
                  follows strict quality control protocols.
                </p>
              </div>
            </div>
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-6">What We Do</h2>
              <div className="prose prose-lg text-muted-foreground">
                <p className="leading-relaxed mb-4">
                  Our business centers on providing complete coating solutions that optimize 
                  performance and efficiency. We offer:
                </p>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <span className="h-2 w-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                    <span>Pre-blended, ready-to-use coating systems for immediate application</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="h-2 w-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                    <span>Modified release polymer systems for controlled drug delivery</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="h-2 w-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                    <span>Functional excipients for tablet manufacturing</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="h-2 w-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                    <span>Customized formulation development services</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="h-2 w-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                    <span>Technical support and on-site consultation</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-16 lg:py-24 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="border-0 shadow-lg">
              <CardContent className="p-8">
                <div className="h-14 w-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
                  <Eye className="h-7 w-7 text-primary" />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-4">Our Vision</h3>
                <p className="text-muted-foreground leading-relaxed">
                  AVKSON Lifescience envisions becoming one of the leading manufacturers of 
                  ready-to-use coating materials through excellence in quality, continuous 
                  innovation, dedicated research, and unwavering commitment to customer 
                  satisfaction. We aim to set industry benchmarks through our products and services.
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg">
              <CardContent className="p-8">
                <div className="h-14 w-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
                  <Target className="h-7 w-7 text-primary" />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-4">Our Mission</h3>
                <p className="text-muted-foreground leading-relaxed">
                  To provide pharmaceutical, nutraceutical, and ayurvedic industries with 
                  superior coating solutions and functional excipients that meet the highest 
                  quality standards. We strive to deliver innovative products, exceptional 
                  technical support, and cost-effective solutions that enable our partners to thrive.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Core values */}
      <section className="py-16 lg:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Our Core Values
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              The principles that guide everything we do at AVKSON Lifescience.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <Card key={index} className="text-center border-border/50">
                <CardContent className="p-6">
                  <div className="h-14 w-14 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <value.icon className="h-7 w-7 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-3">{value.title}</h3>
                  <p className="text-sm text-muted-foreground">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Industries served */}
      <section className="py-16 lg:py-24 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Industries We Serve
            </h2>
            <p className="text-lg opacity-90 max-w-2xl mx-auto">
              Our products and expertise cater to a diverse range of industries 
              within the healthcare and wellness sector.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center p-6 rounded-xl bg-primary-foreground/10">
              <h3 className="text-xl font-semibold mb-3">Pharmaceutical</h3>
              <p className="text-sm opacity-80">
                Coating solutions for tablets, capsules, and pharmaceutical dosage forms 
                meeting strict regulatory standards.
              </p>
            </div>
            <div className="text-center p-6 rounded-xl bg-primary-foreground/10">
              <h3 className="text-xl font-semibold mb-3">Nutraceutical</h3>
              <p className="text-sm opacity-80">
                Specialized coatings for dietary supplements, vitamins, and health 
                supplement products.
              </p>
            </div>
            <div className="text-center p-6 rounded-xl bg-primary-foreground/10">
              <h3 className="text-xl font-semibold mb-3">Ayurvedic</h3>
              <p className="text-sm opacity-80">
                Traditional and modern coating solutions for ayurvedic formulations 
                and herbal products.
              </p>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default About;
