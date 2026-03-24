'use client';

import { Product } from '@/types/product';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Star, ShoppingCart } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  onAddToCart?: (product: Product) => void;
}

export function ProductCard({ product, onAddToCart }: ProductCardProps) {
  const handleAddToCart = () => {
    if (onAddToCart) {
      onAddToCart(product);
    } else {
      console.log('Добавлено в корзину:', product.name);
    }
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('ru-RU', {
      style: 'currency',
      currency: 'RUB',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price);
  };

  const renderStars = (rating: number) => {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    
    return (
      <div className="flex items-center gap-1">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            className={`h-4 w-4 ${
              i < fullStars
                ? 'fill-yellow-400 text-yellow-400'
                : i === fullStars && hasHalfStar
                ? 'fill-yellow-400 text-yellow-400'
                : 'text-gray-300'
            }`}
          />
        ))}
        <span className="ml-1 text-sm text-gray-600">{rating}</span>
      </div>
    );
  };

  return (
    <Card className="group relative overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
      {/* Бейджи */}
      <div className="absolute top-3 left-3 z-10 flex gap-2">
        {product.isNew && (
          <Badge className="bg-green-500 hover:bg-green-600">
            Новинка
          </Badge>
        )}
        {product.discount && (
          <Badge className="bg-red-500 hover:bg-red-600">
            -{product.discount}%
          </Badge>
        )}
        {!product.inStock && (
          <Badge variant="secondary" className="bg-gray-600">
            Нет в наличии
          </Badge>
        )}
      </div>

      <CardHeader className="p-0">
        <div className="relative h-48 w-full overflow-hidden bg-gray-100">
          <img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
          />
        </div>
      </CardHeader>

      <CardContent className="p-4">
        <div className="mb-2">
          <Badge variant="outline" className="text-xs">
            {product.category}
          </Badge>
        </div>
        
        <CardTitle className="mb-2 text-lg line-clamp-2">
          {product.name}
        </CardTitle>
        
        <p className="mb-3 text-sm text-gray-600 line-clamp-2">
          {product.description}
        </p>
        
        {renderStars(product.rating)}
        
        <div className="mt-3 flex items-baseline gap-2">
          <span className="text-2xl font-bold text-gray-900">
            {formatPrice(product.price)}
          </span>
          {product.originalPrice && (
            <span className="text-sm text-gray-500 line-through">
              {formatPrice(product.originalPrice)}
            </span>
          )}
        </div>
      </CardContent>

      <CardFooter className="p-4 pt-0">
        <Button
          className="w-full transition-all duration-300"
          onClick={handleAddToCart}
          disabled={!product.inStock}
          variant={product.inStock ? "default" : "secondary"}
        >
          <ShoppingCart className="mr-2 h-4 w-4" />
          {product.inStock ? 'В корзину' : 'Нет в наличии'}
        </Button>
      </CardFooter>
    </Card>
  );
}