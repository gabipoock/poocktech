import { Smartphone, Laptop, Headphones, Watch, Camera, Gamepad2 } from "lucide-react";
import { categories } from "@/data/products";

const iconMap = {
  smartphone: Smartphone,
  laptop: Laptop,
  headphones: Headphones,
  watch: Watch,
  camera: Camera,
  gamepad2: Gamepad2,
};

const Categories = () => {
  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Explore por Categoria</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Encontre exatamente o que você precisa em nossa ampla seleção de produtos eletrônicos
          </p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {categories.map((category) => {
            const IconComponent = iconMap[category.icon as keyof typeof iconMap];
            
            return (
              <div
                key={category.id}
                className="group cursor-pointer"
              >
                <div className="bg-card border border-border rounded-2xl p-6 text-center hover:border-primary/30 hover:bg-gradient-to-br hover:from-card hover:to-primary/5 transition-all duration-300 transform hover:scale-105">
                  <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-primary/10 to-tech-purple/10 rounded-xl flex items-center justify-center group-hover:from-primary/20 group-hover:to-tech-purple/20 transition-all duration-300">
                    <IconComponent className="w-8 h-8 text-primary group-hover:text-tech-purple transition-colors duration-300" />
                  </div>
                  
                  <h3 className="font-semibold text-foreground mb-2 group-hover:text-primary transition-colors duration-300">
                    {category.name}
                  </h3>
                  
                  <p className="text-sm text-muted-foreground">
                    {category.productCount}+ produtos
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Categories;