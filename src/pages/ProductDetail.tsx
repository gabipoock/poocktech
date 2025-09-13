import { useParams, Navigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { Minus, Plus, ShoppingCart, Star, Heart, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Product, useSupabaseCartStore } from "@/store/supabaseCartStore";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const { addItem } = useSupabaseCartStore();
  const { user } = useAuth();
  const { toast } = useToast();

  useEffect(() => {
    const fetchProduct = async () => {
      if (!id) return;
      
      try {
        const { data, error } = await supabase
          .from('products')
          .select('*')
          .eq('id', id)
          .single();
          
        if (error) throw error;
        setProduct(data);
      } catch (error) {
        console.error('Error fetching product:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const handleAddToCart = async () => {
    if (!user) {
      toast({
        title: 'Login necessário',
        description: 'Você precisa fazer login para adicionar ao carrinho.',
        variant: 'destructive',
      });
      return;
    }

    if (!product) return;

    for (let i = 0; i < quantity; i++) {
      await addItem(product, user.id);
    }
    
    toast({
      title: "Produto adicionado!",
      description: `${quantity}x ${product.name} adicionado ao carrinho.`,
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
        className={`w-5 h-5 ${
          i < rating ? 'fill-yellow-400 text-yellow-400' : 'text-muted-foreground'
        }`}
      />
    ));
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
        </div>
      </div>
    );
  }

  if (!product) {
    return <Navigate to="/404" replace />;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Product Image */}
        <div className="relative">
          <div className="relative overflow-hidden rounded-lg bg-gradient-to-br from-muted/20 to-muted/5 aspect-square">
            {/* Badges */}
            <div className="absolute top-4 left-4 z-10 flex flex-col gap-2">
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
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Product Info */}
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold mb-2">{product.name}</h1>
            
            {/* Rating */}
            <div className="flex items-center gap-4 mb-4">
              <div className="flex items-center gap-1">
                {renderStars(product.rating || 4)}
              </div>
              <span className="text-muted-foreground">
                ({product.review_count || 0} avaliações)
              </span>
              <Badge variant="outline">{product.category}</Badge>
            </div>

            {/* Price */}
            <div className="mb-6">
              <div className="flex items-baseline gap-4">
                <span className="text-4xl font-bold text-primary">
                  {formatPrice(product.price)}
                </span>
                {product.original_price && (
                  <div className="flex flex-col">
                    <span className="text-lg text-muted-foreground line-through">
                      {formatPrice(product.original_price)}
                    </span>
                    <span className="text-green-600 font-medium">
                      Economize {formatPrice(product.original_price - product.price)}
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Description */}
          {product.description && (
            <div>
              <h3 className="text-lg font-semibold mb-2">Descrição</h3>
              <p className="text-muted-foreground">{product.description}</p>
            </div>
          )}

          {/* Quantity Selector */}
          <div className="flex items-center gap-4">
            <span className="font-medium">Quantidade:</span>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="icon"
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                disabled={quantity <= 1}
              >
                <Minus className="w-4 h-4" />
              </Button>
              <span className="w-12 text-center font-semibold text-lg">
                {quantity}
              </span>
              <Button
                variant="outline"
                size="icon"
                onClick={() => setQuantity(quantity + 1)}
              >
                <Plus className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="space-y-4">
            <Button
              size="lg"
              onClick={handleAddToCart}
              className="w-full"
            >
              <ShoppingCart className="w-5 h-5 mr-2" />
              Adicionar ao Carrinho
            </Button>

            <div className="flex gap-4">
              <Button variant="outline" size="lg" className="flex-1">
                <Heart className="w-5 h-5 mr-2" />
                Favoritar
              </Button>
              <Button variant="outline" size="lg" className="flex-1">
                <Share2 className="w-5 h-5 mr-2" />
                Compartilhar
              </Button>
            </div>
          </div>

          {/* Product Features */}
          <div className="border-t pt-6">
            <h3 className="text-lg font-semibold mb-4">Informações do Produto</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-muted/50 p-3 rounded-lg">
                <span className="text-sm font-medium text-muted-foreground">Categoria</span>
                <p className="font-semibold">{product.category}</p>
              </div>
              <div className="bg-muted/50 p-3 rounded-lg">
                <span className="text-sm font-medium text-muted-foreground">Avaliação</span>
                <p className="font-semibold">{product.rating || 4}/5 estrelas</p>
              </div>
              <div className="bg-muted/50 p-3 rounded-lg">
                <span className="text-sm font-medium text-muted-foreground">Garantia</span>
                <p className="font-semibold">1 ano</p>
              </div>
              <div className="bg-muted/50 p-3 rounded-lg">
                <span className="text-sm font-medium text-muted-foreground">Entrega</span>
                <p className="font-semibold">2-5 dias úteis</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;