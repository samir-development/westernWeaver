import Link from 'next/link';
import { Logo } from './icons';

const footerNavs = [
  { href: '#', name: 'About' },
  { href: '#', name: 'Contact' },
  { href: '#', name: 'Shipping & Returns' },
  { href: '#', name: 'FAQ' },
];

export default function Footer() {
  return (
    <footer className="border-t bg-card">
      <div className="container mx-auto px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-8 md:flex-row">
          <div className="text-center md:text-left">
            <Link href="/">
              <Logo />
            </Link>
            <p className="mt-2 max-w-xs text-sm text-muted-foreground">
              Authentic western-style clothing and footwear for the modern pioneer.
            </p>
          </div>
          <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            {footerNavs.map((item) => (
              <li key={item.name}>
                <a
                  href={item.href}
                  className="text-foreground transition-colors hover:text-primary"
                >
                  {item.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-8 border-t pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Western Weaver. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
