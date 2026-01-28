import { Link } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Pill, 
  Shield, 
  Droplets, 
  Sparkles, 
  Clock, 
  Layers,
  Candy,
  FlaskConical
} from "lucide-react";

const categories = [
  {
    icon: Pill,
    title: "Immediate Release Film Coating",
    description: "HPMC and PVA based film coatings for pharmaceutical tablets with consistent quality and appearance.",
  },
  {
    icon: Shield,
    title: "Enteric Coatings",
    description: "Methacrylic acid copolymer and HPMC phthalate based coatings for gastric protection.",
  },
  {
    icon: Layers,
    title: "Seal Coatings",
    description: "HPMC based seal coat systems providing excellent moisture protection between layers.",
  },
  {
    icon: Droplets,
    title: "Moisture Barrier Coatings",
    description: "Specialized moisture barrier systems for sensitive pharmaceutical products.",
  },
  {
    icon: Candy,
    title: "Sugar Coatings",
    description: "HPMC and sugar based sprayable coating systems for traditional sugar-coated tablets.",
  },
  {
    icon: Sparkles,
    title: "Specialty Coatings",
    description: "Flavored, glow, pearl, and transparent coating options for unique product requirements.",
  },
  {
    icon: Clock,
    title: "Sustained Release Polymers",
    description: "Specialized polymers for modified release formulations complying with pharmacopeial standards.",
  },
  {
    icon: FlaskConical,
    title: "Direct Compression Excipients",
    description: "Ready-to-use DC granules for enhanced dissolution and tablet manufacturing efficiency.",
  },
];

const ProductCategories = () => {
  return (
    <section className="py-16 lg:py-24 bg-secondary/30">
      <div className="container mx-auto px-4">
        {/* Section header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Our Product Range
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Comprehensive coating solutions under the AVCOAT™ brand, designed for pharmaceutical, 
            nutraceutical, and ayurvedic applications.
          </p>
        </div>

        {/* Product grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category, index) => (
            <Card 
              key={index} 
              className="group hover:shadow-lg transition-all duration-300 border-border/50 hover:border-primary/30"
            >
              <CardHeader className="pb-4">
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <category.icon className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="text-lg">{category.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-sm leading-relaxed">
                  {category.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <Link 
            to="/products" 
            className="inline-flex items-center gap-2 text-primary font-medium hover:underline"
          >
            View Complete Product Catalog
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ProductCategories;
