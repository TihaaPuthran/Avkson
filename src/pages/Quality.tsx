import Layout from "@/components/layout/Layout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  ShieldCheck, 
  Award, 
  FileCheck, 
  FlaskConical, 
  CheckCircle,
  Microscope,
  ClipboardCheck,
  RefreshCcw
} from "lucide-react";

const certifications = [
  {
    icon: Award,
    title: "ISO 9001:2015 Certified",
    description: "Our quality management system is certified to ISO 9001:2015 standards, demonstrating our commitment to consistent quality and continuous improvement in all our processes.",
  },
];

const qualityPractices = [
  {
    icon: FlaskConical,
    title: "Raw Material Testing",
    description: "All incoming raw materials undergo rigorous quality testing before use in production to ensure they meet our specifications and regulatory requirements.",
  },
  {
    icon: Microscope,
    title: "In-Process Quality Control",
    description: "Continuous monitoring and testing during manufacturing ensures each batch meets our stringent quality parameters throughout the production process.",
  },
  {
    icon: ClipboardCheck,
    title: "Finished Product Testing",
    description: "Comprehensive testing of finished products including appearance, particle size, moisture content, and performance characteristics before release.",
  },
  {
    icon: RefreshCcw,
    title: "Batch-to-Batch Consistency",
    description: "Our robust quality control systems ensure consistent product performance and characteristics across all production batches.",
  },
];

const commitments = [
  "Compliance with pharmacopeial standards and regulatory guidelines",
  "Use of industry-standard, regulatory-accepted ingredients",
  "Comprehensive documentation and traceability",
  "Regular internal audits and continuous improvement",
  "Customer feedback integration for quality enhancement",
  "Trained and competent personnel at all levels",
  "Calibrated and validated equipment and processes",
  "Environmental controls in manufacturing areas",
];

const Quality = () => {
  return (
    <Layout>
      {/* Page header */}
      <section className="bg-secondary/30 py-16 lg:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Quality & Certifications
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              At AVKSON Lifescience, quality is not just a goal – it's the foundation of 
              everything we do. Our commitment to excellence is reflected in our certifications, 
              processes, and the trust our customers place in us.
            </p>
          </div>
        </div>
      </section>

      {/* Certification section */}
      <section className="py-16 lg:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              Our Certifications
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Third-party certifications that validate our commitment to quality.
            </p>
          </div>

          <div className="max-w-2xl mx-auto">
            {certifications.map((cert, index) => (
              <Card key={index} className="border-primary/30 bg-primary/5">
                <CardHeader className="text-center">
                  <div className="h-20 w-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <cert.icon className="h-10 w-10 text-primary" />
                  </div>
                  <CardTitle className="text-2xl">{cert.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-center text-base leading-relaxed">
                    {cert.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Quality practices */}
      <section className="py-16 lg:py-24 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              Quality Control Practices
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Rigorous quality control at every stage of our manufacturing process.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {qualityPractices.map((practice, index) => (
              <Card key={index} className="border-border/50">
                <CardHeader>
                  <div className="flex items-center gap-4">
                    <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <practice.icon className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle className="text-lg">{practice.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-sm leading-relaxed">
                    {practice.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Quality commitments */}
      <section className="py-16 lg:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-6">
                Our Quality Commitments
              </h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Quality at AVKSON Lifescience encompasses every aspect of our operations, 
                from raw material selection to final product delivery. We are committed to 
                maintaining the highest standards in the industry.
              </p>
              
              <div className="grid grid-cols-1 gap-3">
                {commitments.map((commitment, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-muted-foreground">{commitment}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-primary rounded-2xl p-8 lg:p-12 text-primary-foreground">
              <div className="h-16 w-16 rounded-xl bg-primary-foreground/20 flex items-center justify-center mb-6">
                <ShieldCheck className="h-8 w-8" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Quality Policy</h3>
              <p className="opacity-90 leading-relaxed mb-6">
                AVKSON Lifescience is committed to providing pharmaceutical, nutraceutical, 
                and ayurvedic industries with superior coating solutions and functional 
                excipients that meet the highest quality standards through continuous 
                improvement, innovation, and customer focus.
              </p>
              <div className="flex items-center gap-4 pt-6 border-t border-primary-foreground/20">
                <FileCheck className="h-6 w-6" />
                <span className="font-medium">ISO 9001:2015 Compliant</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Regulatory compliance */}
      <section className="py-16 lg:py-24 bg-secondary/30">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-foreground mb-6">
            Regulatory Compliance
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            All AVCOAT™ products are manufactured using industry-standard, regulatory-accepted 
            polymers, pigments, and plasticizers. Our formulations are designed to meet 
            pharmaceutical regulatory requirements and can be applied with standard film 
            coating processes and equipment. We provide formulation, technical, regulatory, 
            and quality support through every step of your development, scale-up, and production process.
          </p>
        </div>
      </section>
    </Layout>
  );
};

export default Quality;
