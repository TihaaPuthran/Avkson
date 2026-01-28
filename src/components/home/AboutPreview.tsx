import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const AboutPreview = () => {
  return (
    <section className="py-16 lg:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
            About AVKSON Lifescience
          </h2>
          <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
            AVKSON Lifescience is engaged in the design, development, and technical support of 
            advanced tablet coating systems, modified release technologies, and functional 
            excipients. We cater to the pharmaceutical, ayurvedic, nutraceutical, and health 
            supplement industries.
          </p>
          <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
            Our AVCOAT™ range offers high-quality, pre-blended, ready-to-use coating solutions 
            that optimize performance and efficiency. Based on industry-standard polymers, 
            pigments, and plasticizers, our products meet all regulatory requirements while 
            being applied with standard film coating processes and equipment.
          </p>
          <Link 
            to="/about" 
            className="inline-flex items-center gap-2 text-primary font-medium hover:underline"
          >
            Learn More About Us
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default AboutPreview;
