"use client"

import { useState } from 'react';
import type { Product } from '@/lib/types';
import { useCart } from '@/context/cart-context';
import { Button } from './ui/button';
import { Label } from './ui/label';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { ShoppingBag } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface ProductPurchaseFormProps {
    product: Product;
}

export default function ProductPurchaseForm({ product }: ProductPurchaseFormProps) {
    const { addToCart } = useCart();
    const { toast } = useToast();
    const [selectedSize, setSelectedSize] = useState(product.options.sizes[0]);
    const [selectedColor, setSelectedColor] = useState(product.options.colors[0]);
    const [quantity, setQuantity] = useState(1);
    
    const handleAddToCart = () => {
        addToCart({
            productId: product.id,
            name: product.name,
            image: product.images[0],
            price: product.price,
            size: selectedSize,
            color: selectedColor,
            quantity: quantity,
        });
    };
    
    return (
        <div className="space-y-6">
            <div>
              <Label className="text-lg font-semibold">Size</Label>
              <RadioGroup value={selectedSize} onValueChange={setSelectedSize} className="mt-2 flex flex-wrap gap-2">
                {product.options.sizes.map((size) => (
                  <div key={size}>
                    <RadioGroupItem value={size} id={`size-${size}`} className="sr-only" />
                    <Label
                      htmlFor={`size-${size}`}
                      className="cursor-pointer rounded-md border-2 border-muted bg-transparent px-4 py-2 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-primary peer-data-[state=checked]:text-primary-foreground"
                    >
                      {size}
                    </Label>
                  </div>
                ))}
              </RadioGroup>
            </div>
    
            <div>
              <Label className="text-lg font-semibold">Color</Label>
              <RadioGroup value={selectedColor} onValueChange={setSelectedColor} className="mt-2 flex flex-wrap gap-2">
                {product.options.colors.map((color) => (
                  <div key={color}>
                    <RadioGroupItem value={color} id={`color-${color}`} className="sr-only" />
                    <Label
                      htmlFor={`color-${color}`}
                      className="cursor-pointer rounded-md border-2 border-muted bg-transparent px-4 py-2 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-primary peer-data-[state=checked]:text-primary-foreground"
                    >
                      {color}
                    </Label>
                  </div>
                ))}
              </RadioGroup>
            </div>

            <div className="flex items-center gap-4">
                <div className="w-24">
                    <Label htmlFor="quantity" className="text-lg font-semibold">Quantity</Label>
                    <input type="number" id="quantity" value={quantity} onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value)))} className="mt-2 w-full rounded-md border p-2 text-center" />
                </div>
                <Button onClick={handleAddToCart} size="lg" className="w-full mt-8 bg-accent text-accent-foreground hover:bg-accent/90">
                    <ShoppingBag className="mr-2 h-5 w-5" />
                    Add to Cart
                </Button>
            </div>
          </div>
    )
}
