import type { SVGProps } from "react";

export function Star({ className, ...rest }: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...rest} xmlns="http://www.w3.org/2000/svg">
      <path
        d="M12 2 L13.6 9.4 L21 11 L13.6 12.6 L12 20 L10.4 12.6 L3 11 L10.4 9.4 Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function Sparkle({ className }: { className?: string }) {
  return (
    <span className={`inline-block animate-twinkle ${className ?? ""}`}>
      <Star className="h-full w-full text-accent" />
    </span>
  );
}

export function Cross({ className, ...rest }: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...rest} xmlns="http://www.w3.org/2000/svg">
      <path d="M4 4 L20 20 M20 4 L4 20" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="square" />
    </svg>
  );
}

export function Pixel({ className }: { className?: string }) {
  return (
    <span
      className={`inline-block bg-accent ${className ?? ""}`}
      style={{ width: "0.55em", height: "0.55em" }}
    />
  );
}
