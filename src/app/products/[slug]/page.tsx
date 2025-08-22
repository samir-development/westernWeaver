import { products } from '@/lib/data';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { formatPrice } from '@/lib/utils';
import { Star } from 'lucide-react';
import ProductPurchaseForm from '@/components/product-purchase-form';

export async function generateStaticParams() {
    return products.map((product) => ({
      slug: product.slug,
    }));
  }

export default function ProductPage({ params }: { params: { slug: string } }) {
  const product = products.find((p) => p.slug === params.slug);

  if (!product) {
    notFound();
  }

  return (
    <div className="container mx-auto max-w-6xl py-8 md:py-16">
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        <div>
          <Carousel className="w-full">
            <CarouselContent>
              {product.images.map((image, index) => (
                <CarouselItem key={index}>
                  <Card className="overflow-hidden">
                    <CardContent className="p-0">
                      <Image
                        src={image}
                        alt={`${product.name} image ${index + 1}`}
                        width={800}
                        height={800}
                        className="aspect-square w-full object-cover"
                        data-ai-hint="western product"
                      />
                    </CardContent>
                  </Card>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="left-4" />
            <CarouselNext className="right-4" />
          </Carousel>
        </div>
        <div>
          <Card>
            <CardHeader>
              <CardTitle className="font-headline text-3xl md:text-4xl">
                {product.name}
              </CardTitle>
              <div className="flex items-center gap-4 pt-2">
                <p className="text-2xl font-bold text-primary">
                  {formatPrice(product.price)}
                </p>
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`h-5 w-5 ${
                        i < Math.round(product.reviews.rating)
                          ? 'text-amber-500 fill-amber-500'
                          : 'text-gray-300'
                      }`}
                    />
                  ))}
                  <span className="ml-2 text-sm text-muted-foreground">
                    ({product.reviews.count} reviews)
                  </span>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-base text-foreground/80">
                {product.description}
              </CardDescription>

              <div className="mt-6">
                <ProductPurchaseForm product={product} />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
