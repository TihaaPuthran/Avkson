import { useState } from "react";
import Layout from "@/components/layout/Layout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock,
  Send
} from "lucide-react";

const SUPABASE_URL = "https://f3509118-2d93-43c8-8873-0799b6aeded9.supabase.co";

const contactInfo = [
  {
    icon: MapPin,
    title: "Plant Address",
    content: [
      "Kh. No.-1100, Salempur Rajputana Industrial Area",
      "Roorkee-247667, Distt.- Haridwar",
      "Uttarakhand, India"
    ],
  },
  {
    icon: Phone,
    title: "Phone Numbers",
    content: [
      "+91 8126090031",
      "+91 7417518497",
      "+91-133-2312658"
    ],
    links: [
      "tel:+918126090031",
      "tel:+917417518497",
      "tel:+911332312658"
    ],
  },
  {
    icon: Mail,
    title: "Email Addresses",
    content: [
      "avksonlifescience@gmail.com",
      "plantavksonlifescience@gmail.com"
    ],
    links: [
      "mailto:avksonlifescience@gmail.com",
      "mailto:plantavksonlifescience@gmail.com"
    ],
  },
  {
    icon: Clock,
    title: "Business Hours",
    content: [
      "Monday - Saturday",
      "9:00 AM - 6:00 PM IST"
    ],
  },
];

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const response = await fetch(`${SUPABASE_URL}/functions/v1/send-contact-inquiry`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (!response.ok) {
        console.error('Error sending inquiry:', result);
        toast({
          title: "Error",
          description: result.error || "Failed to send your inquiry. Please try again or contact us directly via phone or email.",
          variant: "destructive",
        });
        return;
      }

      toast({
        title: "Inquiry Submitted",
        description: "Thank you for your interest. We will get back to you within 24-48 hours.",
      });
      
      setFormData({
        name: "",
        company: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
      });
    } catch (error) {
      console.error('Error sending inquiry:', error);
      toast({
        title: "Error",
        description: "Failed to send your inquiry. Please try again or contact us directly via phone or email.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Layout>
      {/* Page header */}
      <section className="bg-secondary/30 py-16 lg:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Contact Us
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Get in touch with our team for technical consultation, product inquiries, 
              or partnership opportunities. We're here to help you succeed.
            </p>
          </div>
        </div>
      </section>

      {/* Contact section */}
      <section className="py-16 lg:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Contact information */}
            <div className="lg:col-span-1 space-y-6">
              <h2 className="text-2xl font-bold text-foreground mb-6">Get In Touch</h2>
              
              {contactInfo.map((info, index) => (
                <Card key={index} className="border-border/50">
                  <CardHeader className="pb-2">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                        <info.icon className="h-5 w-5 text-primary" />
                      </div>
                      <CardTitle className="text-lg">{info.title}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    {info.content.map((line, lIndex) => (
                      info.links ? (
                        <a 
                          key={lIndex} 
                          href={info.links[lIndex]}
                          className="block text-sm text-muted-foreground hover:text-primary transition-colors"
                        >
                          {line}
                        </a>
                      ) : (
                        <p key={lIndex} className="text-sm text-muted-foreground">
                          {line}
                        </p>
                      )
                    ))}
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Contact form */}
            <div className="lg:col-span-2">
              <Card className="border-border/50">
                <CardHeader>
                  <CardTitle className="text-2xl">Send Us an Inquiry</CardTitle>
                  <CardDescription>
                    Fill out the form below and our team will get back to you within 24-48 hours.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="name">Full Name *</Label>
                        <Input
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="Your name"
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="company">Company Name</Label>
                        <Input
                          id="company"
                          name="company"
                          value={formData.company}
                          onChange={handleChange}
                          placeholder="Your company"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="email">Email Address *</Label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="your@email.com"
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="phone">Phone Number</Label>
                        <Input
                          id="phone"
                          name="phone"
                          type="tel"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="+91 XXXXXXXXXX"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="subject">Subject *</Label>
                      <Input
                        id="subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        placeholder="How can we help you?"
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="message">Message *</Label>
                      <Textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Please describe your requirements or inquiry in detail..."
                        rows={5}
                        required
                      />
                    </div>

                    <Button type="submit" size="lg" disabled={isSubmitting}>
                      {isSubmitting ? (
                        "Submitting..."
                      ) : (
                        <>
                          Send Inquiry
                          <Send className="ml-2 h-5 w-5" />
                        </>
                      )}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Map section */}
      <section className="py-16 lg:py-24 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-foreground mb-4">Our Location</h2>
            <p className="text-muted-foreground">
              Visit our manufacturing facility in Roorkee, Uttarakhand
            </p>
          </div>
          
          <div className="rounded-xl overflow-hidden shadow-lg h-[400px]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3456.7890!2d77.8893!3d29.8601!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjnCsDUxJzM2LjQiTiA3N8KwNTMnMjEuNSJF!5e0!3m2!1sen!2sin!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="AVKSON Lifescience Location"
            />
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;
