import { Star, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Product, useSupabaseCartStore } from "@/store/supabaseCartStore";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { Link } from "react-router-dom";

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  const { addItem } = useSupabaseCartStore();
  const { user } = useAuth();
  const { toast } = useToast();

  const handleAddToCart = async (e: React.MouseEvent) => {
    e.preventDefault();
    
    if (!user) {
      toast({
        title: 'Login necessário',
        description: 'Você precisa fazer login para adicionar ao carrinho.',
        variant: 'destructive',
      });
      return;
    }

    await addItem(product, user.id);
    toast({
      title: "Produto adicionado!",
      description: `${product.name} foi adicionado ao carrinho.`,
    });
  };

  const formatPrice = (price: number) => {
    return price.toLocaleString('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    });
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${
          i < rating ? 'fill-yellow-400 text-yellow-400' : 'text-muted-foreground'
        }`}
      />
    ));
  };

  return (
    <Link to={`/product/${product.id}`}>
      <Card className="group overflow-hidden bg-card border-border hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300 transform hover:scale-[1.02]">
        <CardContent className="p-0">
          {/* Product Image */}
          <div className="relative overflow-hidden bg-gradient-to-br from-muted/20 to-muted/5">
            {/* Badges */}
            <div className="absolute top-3 left-3 z-10 flex flex-col gap-2">
              {product.badge && (
                <Badge 
                  variant={product.badge === "Mais Vendido" ? "default" : product.badge === "Novo" ? "secondary" : "outline"}
                  className={
                    product.badge === "Mais Vendido" 
                      ? "bg-primary text-white" 
                      : product.badge === "Novo" 
                      ? "bg-green-600 text-white" 
                      : product.badge === "Premium"
                      ? "bg-yellow-600 text-white"
                      : ""
                  }
                >
                  {product.badge}
                </Badge>
              )}
              {product.discount && (
                <Badge variant="destructive" className="bg-red-600 text-white">
                  -{product.discount}%
                </Badge>
              )}
            </div>

            <img
              src={product.image}
              alt={product.name}
              className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
            />
          </div>

          {/* Product Info */}
          <div className="p-4 space-y-3">
            <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors duration-300">
              {product.name}
            </h3>

            {/* Rating */}
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1">
                {renderStars(product.rating || 4)}
              </div>
              <span className="text-sm text-muted-foreground">
                ({product.review_count || 0})
              </span>
            </div>

            {/* Price */}
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="text-2xl font-bold text-primary">
                  {formatPrice(product.price)}
                </span>
                {product.original_price && (
                  <span className="text-sm text-muted-foreground line-through">
                    {formatPrice(product.original_price)}
                  </span>
                )}
              </div>
            </div>

            {/* Add to Cart Button */}
            <Button 
              onClick={handleAddToCart}
              className="w-full"
            >
              <ShoppingCart className="w-4 h-4 mr-2" />
              Adicionar ao Carrinho
            </Button>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
};

export default ProductCard;