import type { SVGProps } from 'react';

export function CowboyHatIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M12 4a5 5 0 0 0-5 5v1h10V9a5 5 0 0 0-5-5z" />
      <path d="M3 15s2 2 9 2 9-2 9-2" />
      <path d="M3 15v-2a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v2" />
    </svg>
  );
}

export function BootIcon(props: SVGProps<SVGSVGElement>) {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        {...props}
      >
        <path d="M16 16v-5a2 2 0 0 0-2-2h-1.5" />
        <path d="M12.5 16H9.83a2 2 0 0 1-1.98-2.28L8.2 5.25A2 2 0 0 1 10.18 3h3.64a2 2 0 0 1 1.98 2.28l.35 8.47" />
        <path d="m17 16 1.3 1.3a1 1 0 0 0 1.4-1.4L18 14" />
        <path d="M20 21H4" />
      </svg>
    )
  }

export function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <div className="flex items-center gap-2" {...props}>
      <CowboyHatIcon className="h-8 w-8 text-primary" />
      <span className="font-headline text-2xl font-bold text-foreground">
        Western Weaver
      </span>
    </div>
  );
}
