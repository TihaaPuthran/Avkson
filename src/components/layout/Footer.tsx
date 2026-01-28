import { Link } from "react-router-dom";
import { Phone, Mail, MapPin } from "lucide-react";
import logo from "@/assets/avkson-logo.jpeg";

const Footer = () => {
  return (
    <footer className="bg-foreground text-background">
      {/* Main footer content */}
      <div className="container mx-auto px-4 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Company info */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <img src={logo} alt="AVKSON Lifescience" className="h-12 w-auto bg-background rounded p-1" />
              <div>
                <span className="text-lg font-bold block leading-tight">AVKSON</span>
                <span className="text-xs opacity-70">Lifescience</span>
              </div>
            </div>
            <p className="text-sm opacity-80 leading-relaxed">
              A trusted manufacturer of ready-to-use coating systems and functional excipients for pharmaceutical, nutraceutical, and ayurvedic applications.
            </p>
            <p className="mt-4 text-sm font-medium text-primary-foreground bg-primary/20 inline-block px-3 py-1 rounded">
              ISO 9001:2015 Certified
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-3">
              {[
                { href: "/", label: "Home" },
                { href: "/about", label: "About Us" },
                { href: "/products", label: "Products" },
                { href: "/technical-support", label: "Technical Support" },
                { href: "/quality", label: "Quality" },
                { href: "/contact", label: "Contact" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-sm opacity-80 hover:opacity-100 transition-opacity"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Product Categories */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Product Range</h3>
            <ul className="space-y-3">
              {[
                "Film Coating Systems",
                "Enteric Coatings",
                "Seal Coatings",
                "Moisture Barrier",
                "Sugar Coatings",
                "Sustained Release Polymers",
                "Direct Compression Excipients",
              ].map((product) => (
                <li key={product}>
                  <Link
                    to="/products"
                    className="text-sm opacity-80 hover:opacity-100 transition-opacity"
                  >
                    {product}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 mt-0.5 opacity-80 flex-shrink-0" />
                <p className="text-sm opacity-80">
                  Kh. No.-1100, Salempur Rajputana Industrial Area,
                  Roorkee-247667, Distt.- Haridwar, Uttarakhand, India
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-5 w-5 opacity-80" />
                <div className="text-sm opacity-80">
                  <a href="tel:+918126090031" className="block hover:opacity-100">+91 8126090031</a>
                  <a href="tel:+917417518497" className="block hover:opacity-100">+91 7417518497</a>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-5 w-5 opacity-80" />
                <a href="mailto:avksonlifescience@gmail.com" className="text-sm opacity-80 hover:opacity-100">
                  avksonlifescience@gmail.com
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Disclaimer and copyright */}
      <div className="border-t border-background/10">
        <div className="container mx-auto px-4 py-6">
          <p className="text-xs opacity-60 mb-4 leading-relaxed">
            <strong>Disclaimer:</strong> The information provided on this website is for general guidance only. All suggestions and recommendations are made without warranty or guarantee. It is the responsibility of the customer to assess the suitability of our products for specific applications. All information is provided as guidelines and should not be considered to infringe any patent.
          </p>
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm opacity-70">
            <p>© {new Date().getFullYear()} AVKSON Lifescience. All rights reserved.</p>
            <p>A Name You Can Trust</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
