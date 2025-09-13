import { Facebook, Instagram, Twitter, Youtube } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-card border-t border-border">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-tech-purple flex items-center justify-center">
                <span className="text-lg font-bold text-white">PT</span>
              </div>
              <span className="text-xl font-bold text-foreground">PoockTech</span>
            </div>
            <p className="text-muted-foreground">
              Sua loja especializada em eletrônicos premium com as melhores marcas e preços do mercado.
            </p>
            <div className="flex items-center gap-4">
              <Facebook className="w-5 h-5 text-muted-foreground hover:text-primary cursor-pointer transition-colors" />
              <Instagram className="w-5 h-5 text-muted-foreground hover:text-primary cursor-pointer transition-colors" />
              <Twitter className="w-5 h-5 text-muted-foreground hover:text-primary cursor-pointer transition-colors" />
              <Youtube className="w-5 h-5 text-muted-foreground hover:text-primary cursor-pointer transition-colors" />
            </div>
          </div>

          {/* Products */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">Produtos</h3>
            <div className="space-y-2">
              <Link to="/category/smartphones" className="block text-muted-foreground hover:text-primary transition-colors">
                Smartphones
              </Link>
              <Link to="/category/laptops" className="block text-muted-foreground hover:text-primary transition-colors">
                Laptops
              </Link>
              <Link to="/category/headphones" className="block text-muted-foreground hover:text-primary transition-colors">
                Fones de Ouvido
              </Link>
              <Link to="/category/smartwatches" className="block text-muted-foreground hover:text-primary transition-colors">
                Smartwatches
              </Link>
            </div>
          </div>

          {/* Support */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">Atendimento</h3>
            <div className="space-y-2">
              <Link to="/help" className="block text-muted-foreground hover:text-primary transition-colors">
                Central de Ajuda
              </Link>
              <Link to="/contact" className="block text-muted-foreground hover:text-primary transition-colors">
                Fale Conosco
              </Link>
              <Link to="/returns" className="block text-muted-foreground hover:text-primary transition-colors">
                Trocas e Devoluções
              </Link>
              <Link to="/warranty" className="block text-muted-foreground hover:text-primary transition-colors">
                Garantia
              </Link>
            </div>
          </div>

          {/* Company */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">Empresa</h3>
            <div className="space-y-2">
              <Link to="/about" className="block text-muted-foreground hover:text-primary transition-colors">
                Sobre Nós
              </Link>
              <Link to="/careers" className="block text-muted-foreground hover:text-primary transition-colors">
                Trabalhe Conosco
              </Link>
              <Link to="/privacy" className="block text-muted-foreground hover:text-primary transition-colors">
                Política de Privacidade
              </Link>
              <Link to="/terms" className="block text-muted-foreground hover:text-primary transition-colors">
                Termos de Uso
              </Link>
            </div>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8 text-center text-muted-foreground">
          <p>&copy; 2024 PoockTech. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;