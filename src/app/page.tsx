import { products, categories } from '@/lib/data';
import ProductGrid from '@/components/product-grid';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function Home() {
  return (
    <div>
      <section className="relative h-[60vh] min-h-[400px] bg-cover bg-center bg-no-repeat" style={{ backgroundImage: "url('https://placehold.co/1600x900.png')" }} data-ai-hint="western landscape">
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 flex h-full flex-col items-center justify-center text-center text-white">
          <h1 className="font-headline text-4xl font-bold md:text-6xl lg:text-7xl">Western Weaver</h1>
          <p className="mt-4 max-w-2xl font-body text-lg md:text-xl">
            Crafting Authentic Western Traditions for the Modern Frontier.
          </p>
          <Button asChild size="lg" className="mt-8 bg-accent text-accent-foreground hover:bg-accent/90">
            <Link href="#products">Shop Now</Link>
          </Button>
        </div>
      </section>

      <section id="products" className="py-12 md:py-20">
        <ProductGrid products={products} categories={categories} />
      </section>
    </div>
  );
}
