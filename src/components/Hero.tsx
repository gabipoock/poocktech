import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import heroImage from "@/assets/hero-tech.jpg";

const Hero = () => {
  return (
    <section className="relative min-h-[600px] bg-gradient-to-br from-background via-background to-secondary/20 overflow-hidden">
      <div className="container mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20">
              <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
              <span className="text-sm text-primary font-medium">Tecnologia de Ponta</span>
            </div>
            
            <div className="space-y-4">
              <h1 className="text-4xl lg:text-6xl font-bold leading-tight">
                Os Melhores
                <br />
                <span className="bg-gradient-to-r from-primary to-tech-purple bg-clip-text text-transparent">
                  Eletrônicos
                </span>
                <br />
                do Mercado
              </h1>
              
              <p className="text-lg text-muted-foreground max-w-md">
                Descubra nossa seleção exclusiva de produtos eletrônicos premium com tecnologia de última geração.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button variant="gradient" size="lg">
                Explorar Produtos
              </Button>
              <Button variant="gradient-outline" size="lg">
                Ver Ofertas
              </Button>
            </div>
          </div>
          
          {/* Right Content - Hero Image */}
          <div className="relative">
            <div className="absolute top-4 right-4 z-10">
              <Badge className="bg-gradient-to-r from-primary to-tech-purple text-white px-4 py-2 text-lg font-bold shadow-lg">
                Até 50% OFF
              </Badge>
            </div>
            
            <div className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-card to-muted/20 p-8 border border-border/50 backdrop-blur-sm">
              <img 
                src={heroImage}
                alt="Produtos eletrônicos premium"
                className="w-full h-auto rounded-lg object-cover"
              />
              
              {/* Glow Effect */}
              <div className="absolute inset-0 bg-gradient-to-t from-primary/20 via-transparent to-transparent rounded-2xl"></div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Background Elements */}
      <div className="absolute top-1/4 left-0 w-72 h-72 bg-primary/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-tech-purple/10 rounded-full blur-3xl"></div>
    </section>
  );
};

export default Hero;