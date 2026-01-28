import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Phone, Mail } from "lucide-react";

const CTASection = () => {
  return (
    <section className="py-16 lg:py-24 bg-primary text-primary-foreground">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Partner with Us?
          </h2>
          <p className="text-lg opacity-90 mb-8 leading-relaxed">
            Whether you need technical consultation, custom formulation development, 
            or want to explore our product range, our team is ready to assist you. 
            Let's build something exceptional together.
          </p>

          {/* CTA buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button 
              asChild 
              size="lg" 
              variant="secondary"
              className="text-base"
            >
              <Link to="/contact">
                Get Technical Consultation
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button 
              asChild 
              size="lg" 
              variant="outline"
              className="text-base border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
            >
              <Link to="/products">Browse Products</Link>
            </Button>
          </div>

          {/* Direct contact options */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-8 border-t border-primary-foreground/20">
            <a 
              href="tel:+918126090031" 
              className="flex items-center gap-2 opacity-90 hover:opacity-100 transition-opacity"
            >
              <Phone className="h-5 w-5" />
              <span>+91 8126090031</span>
            </a>
            <a 
              href="mailto:avksonlifescience@gmail.com" 
              className="flex items-center gap-2 opacity-90 hover:opacity-100 transition-opacity"
            >
              <Mail className="h-5 w-5" />
              <span>avksonlifescience@gmail.com</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
