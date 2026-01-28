import Layout from "@/components/layout/Layout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Info, Pill, Shield, Layers, Droplets, Candy, Sparkles, Clock, FlaskConical } from "lucide-react";

const productData = {
  filmCoating: {
    icon: Pill,
    title: "Immediate Release Film Coating",
    description: "HPMC and PVA based film coating systems for pharmaceutical, nutraceutical, and ayurvedic tablets. Pre-blended, ready to use formulations that optimize performance and efficiency.",
    products: [
      { name: "AVCOAT™ UFC White", description: "HPMC based film coating system", usage: "2.0-2.5%" },
      { name: "AVCOAT™ FCA White", description: "HPMC based aqueous film coating", usage: "2.0-2.5%" },
      { name: "AVCOAT™ FCS White", description: "HPMC based solvent film coating", usage: "2.0-2.5%" },
      { name: "AVCOAT™ FCH White", description: "HPMC based film coating", usage: "2.0-2.5%" },
      { name: "AVCOAT™ FCP White", description: "PVA based film coating", usage: "2.0-2.5%" },
      { name: "AVCOAT™ FC-SS White", description: "HPMC based for sensitive products", usage: "2.0-2.5%" },
      { name: "AVCOAT™ FHS White", description: "HPMC + HPC for nutraceutical & ayurvedic", usage: "2.0-2.5%" },
      { name: "AVCOAT™ FCT (Transparent)", description: "HPMC based transparent coating", usage: "2.0-2.5%" },
    ],
  },
  entericCoating: {
    icon: Shield,
    title: "Enteric Coatings",
    description: "Gastric resistant coating systems designed to protect active ingredients from stomach acid and ensure targeted release in the intestine.",
    products: [
      { name: "AVCOAT™ EC White", description: "Methacrylic acid copolymer based", usage: "7.0-9.0%" },
      { name: "AVCOAT™ ECA White", description: "Aqueous methacrylic acid copolymer", usage: "7.0-9.0%" },
      { name: "AVCOAT™ EC White (Special)", description: "Enhanced enteric coating system", usage: "7.0-9.0%" },
      { name: "AVCOAT™ EC 5S-P White", description: "HPMC phthalate based", usage: "6.0-8.0%" },
      { name: "AVCOAT™ EC 5S-C White", description: "CAP based enteric coating", usage: "7.0-9.0%" },
    ],
  },
  sealCoating: {
    icon: Layers,
    title: "Seal Coatings",
    description: "Sub-coating systems that provide an excellent barrier between the tablet core and the functional coating layers, ensuring product stability and performance.",
    products: [
      { name: "AVCOAT™ Seal Coat White", description: "HPMC based seal coating system", usage: "2.0-3.0%" },
    ],
  },
  moistureBarrier: {
    icon: Droplets,
    title: "Moisture Barrier Coatings",
    description: "Specialized coating systems designed to protect moisture-sensitive active ingredients and ensure extended product shelf life.",
    products: [
      { name: "AVCOAT™ MB White", description: "HPMC based for sensitive products", usage: "2.0-3.0%" },
      { name: "AVCOAT™ MB (Special)", description: "Enhanced moisture barrier including nutraceuticals", usage: "2.0-3.0%" },
    ],
  },
  sugarCoating: {
    icon: Candy,
    title: "Sugar Coatings",
    description: "Traditional and modern sugar coating systems for tablets requiring elegant appearance and taste masking.",
    products: [
      { name: "AVCOAT™ SFC", description: "HPMC and Sugar based, sprayable with hot water (80±10°C)", usage: "Custom" },
      { name: "AVCOAT™ CFC", description: "HPMC and Xylitol for chewable tablets and gum", usage: "Custom" },
    ],
  },
  specialtyCoating: {
    icon: Sparkles,
    title: "Specialty Coatings",
    description: "Unique coating solutions for special applications including flavored, pearl, and glow effects.",
    products: [
      { name: "AVCOAT™ FC (FLV)", description: "Flavored film coating system", usage: "2.0-2.5%" },
      { name: "AVCOAT™ FC (GLOW)", description: "HPMC based glow effect coating", usage: "1.0-2.0%" },
      { name: "AVCOAT™ PEARL", description: "MICA based pearl effect coating", usage: "2.0-2.5%" },
      { name: "AVCOAT™ DUO", description: "MICA based dual effect coating", usage: "2.0-2.5%" },
      { name: "AVCOAT™ CLR", description: "Transparent film coating system", usage: "2.0-2.5%" },
    ],
  },
  sustainedRelease: {
    icon: Clock,
    title: "Sustained Release Polymers",
    description: "Specialized polymer systems for modified and controlled release formulations that comply with pharmacopeial release profiles.",
    products: [
      { name: "AVCOAT™ SR-515 / SR-1001", description: "For Metformin HCl SR Tablets", usage: "As per formulation" },
      { name: "AVCOAT™ SR-516", description: "For Metoprolol Succinate SR Tablets", usage: "As per formulation" },
      { name: "AVCOAT™ SR-517", description: "For Prazosin HCl SR Tablets", usage: "As per formulation" },
      { name: "AVCOAT™ SR-518", description: "For Diltiazem HCl SR Tablets", usage: "As per formulation" },
      { name: "AVCOAT™ SR-519", description: "For Aceclofenac 200 SR Tablets", usage: "As per formulation" },
      { name: "AVCOAT™ SR-520", description: "For Diclofenac 100 SR Tablets", usage: "As per formulation" },
      { name: "AVCOAT™ SR-521", description: "For Indapamide 1.5 SR Tablets", usage: "As per formulation" },
      { name: "AVCOAT™ SR-522", description: "For Ursodeoxycholic Acid SR Tablets", usage: "As per formulation" },
      { name: "AVCOAT™ SR-523", description: "For Topiramate 100mg SR Tablets", usage: "As per formulation" },
      { name: "AVCOAT™ SR-525", description: "For Doxofylline 400mg SR Tablets", usage: "As per formulation" },
      { name: "AVCOAT™ SR-526", description: "For Tranexamic Acid SR Tablets", usage: "As per formulation" },
      { name: "AVCOAT™ SR-527", description: "For Tamsulosin 0.4 SR Tablets", usage: "As per formulation" },
    ],
  },
  directCompression: {
    icon: FlaskConical,
    title: "Direct Compression Excipients",
    description: "Ready-to-use DC granules designed to enhance dissolution and improve tablet manufacturing efficiency.",
    products: [
      { name: "AVCOAT™ DC-1121", description: "For Telmisartan range products - enhanced dissolution", usage: "As per formulation" },
      { name: "AVCOAT™ DC-1122", description: "For Ondansetron mouth dissolving tablets", usage: "As per formulation" },
    ],
  },
};

const Products = () => {
  return (
    <Layout>
      {/* Page header */}
      <section className="bg-secondary/30 py-16 lg:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Our Products
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Comprehensive range of AVCOAT™ coating systems and functional excipients 
              for pharmaceutical, nutraceutical, and ayurvedic applications.
            </p>
          </div>
        </div>
      </section>

      {/* Products section */}
      <section className="py-16 lg:py-24 bg-background">
        <div className="container mx-auto px-4">
          <Tabs defaultValue="filmCoating" className="w-full">
            <TabsList className="flex flex-wrap h-auto gap-2 bg-transparent mb-8 justify-start">
              {Object.entries(productData).map(([key, category]) => (
                <TabsTrigger
                  key={key}
                  value={key}
                  className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground px-4 py-2 rounded-lg border border-border"
                >
                  <category.icon className="h-4 w-4 mr-2" />
                  <span className="hidden sm:inline">{category.title.split(' ').slice(0, 2).join(' ')}</span>
                  <span className="sm:hidden">{category.title.split(' ')[0]}</span>
                </TabsTrigger>
              ))}
            </TabsList>

            {Object.entries(productData).map(([key, category]) => (
              <TabsContent key={key} value={key}>
                <Card className="border-border/50">
                  <CardHeader>
                    <div className="flex items-center gap-4 mb-4">
                      <div className="h-14 w-14 rounded-xl bg-primary/10 flex items-center justify-center">
                        <category.icon className="h-7 w-7 text-primary" />
                      </div>
                      <div>
                        <CardTitle className="text-2xl">{category.title}</CardTitle>
                      </div>
                    </div>
                    <CardDescription className="text-base leading-relaxed">
                      {category.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="overflow-x-auto">
                      <table className="w-full">
                        <thead>
                          <tr className="border-b border-border">
                            <th className="text-left py-3 px-4 font-semibold text-foreground">Product Name</th>
                            <th className="text-left py-3 px-4 font-semibold text-foreground">Description</th>
                            <th className="text-left py-3 px-4 font-semibold text-foreground">Usage Level</th>
                          </tr>
                        </thead>
                        <tbody>
                          {category.products.map((product, index) => (
                            <tr key={index} className="border-b border-border/50 hover:bg-secondary/30">
                              <td className="py-3 px-4 font-medium text-primary">{product.name}</td>
                              <td className="py-3 px-4 text-muted-foreground">{product.description}</td>
                              <td className="py-3 px-4 text-muted-foreground">{product.usage}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            ))}
          </Tabs>

          {/* Disclaimer */}
          <Alert className="mt-8 border-primary/20 bg-primary/5">
            <Info className="h-4 w-4 text-primary" />
            <AlertDescription className="text-sm text-muted-foreground">
              <strong>Disclaimer:</strong> The information provided is for general guidance only. 
              All suggestions and recommendations are made without warranty or guarantee. It is the 
              responsibility of the customer to assess the suitability of our products for specific 
              applications. Additional product variants and customized formulations are available 
              upon request.
            </AlertDescription>
          </Alert>

          {/* Custom formulation note */}
          <Card className="mt-8 border-primary/30 bg-primary/5">
            <CardContent className="p-6">
              <h3 className="text-lg font-semibold text-foreground mb-3">
                Need a Custom Formulation?
              </h3>
              <p className="text-muted-foreground mb-4">
                When you need something unique, AVKSON has the technical and application expertise 
                to work with your formulation team. Our application experts will collaborate with 
                you to develop a customized formulation that optimizes performance and efficiency 
                while meeting all regulatory and customer requirements.
              </p>
              <a 
                href="/contact" 
                className="inline-flex items-center gap-2 text-primary font-medium hover:underline"
              >
                Contact us for custom solutions
                <span aria-hidden="true">→</span>
              </a>
            </CardContent>
          </Card>
        </div>
      </section>
    </Layout>
  );
};

export default Products;
