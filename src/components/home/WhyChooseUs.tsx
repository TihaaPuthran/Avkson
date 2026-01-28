import { CheckCircle, ShieldCheck, Beaker, HeartHandshake, FileCheck, Headphones } from "lucide-react";

const features = [
  {
    icon: ShieldCheck,
    title: "ISO 9001:2015 Certified",
    description: "Our manufacturing processes meet international quality management standards.",
  },
  {
    icon: CheckCircle,
    title: "Batch-to-Batch Consistency",
    description: "Rigorous quality control ensures consistent product performance every time.",
  },
  {
    icon: Beaker,
    title: "Innovation & R&D",
    description: "Continuous research and development for cutting-edge coating solutions.",
  },
  {
    icon: HeartHandshake,
    title: "Cost-Effective Solutions",
    description: "Premium quality products at competitive prices without compromising standards.",
  },
  {
    icon: FileCheck,
    title: "Regulatory Compliance",
    description: "All products meet pharmaceutical regulatory requirements and guidelines.",
  },
  {
    icon: Headphones,
    title: "Technical Support",
    description: "Expert formulation assistance and on-site support from our technical team.",
  },
];

const WhyChooseUs = () => {
  return (
    <section className="py-16 lg:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left content */}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
              Why Choose AVKSON?
            </h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              We are committed to providing our customers with outstanding quality products, 
              innovative solutions, and unmatched technical support. Our focus on continuous 
              improvement and customer satisfaction sets us apart in the industry.
            </p>
            
            <div className="space-y-6">
              {features.slice(0, 3).map((feature, index) => (
                <div key={index} className="flex items-start gap-4">
                  <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <feature.icon className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right content */}
          <div className="bg-secondary/50 rounded-2xl p-8 lg:p-10">
            <div className="space-y-6">
              {features.slice(3).map((feature, index) => (
                <div key={index} className="flex items-start gap-4">
                  <div className="h-10 w-10 rounded-lg bg-background flex items-center justify-center flex-shrink-0">
                    <feature.icon className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-6 mt-10 pt-8 border-t border-border">
              <div className="text-center">
                <p className="text-3xl font-bold text-primary">100+</p>
                <p className="text-sm text-muted-foreground">Product Variants</p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-bold text-primary">500+</p>
                <p className="text-sm text-muted-foreground">Satisfied Clients</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
