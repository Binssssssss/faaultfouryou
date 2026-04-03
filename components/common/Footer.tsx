"use client";

import Link from "next/link";

export function Footer() {
  return (
    <footer className="group fixed bottom-0 left-0 w-full z-50 flex gap-20 md:gap-40 items-start justify-center p-8 text-muted-foreground bg-transparent font-serif tracking-wide">
      
      {/* BACKGROUND LAYER: Switched to theme-aware variables and backdrop blur */}
      <div className="absolute inset-0 -z-10 
                       from-background/90 to-transparent 
                      backdrop-blur-sm opacity-0 group-hover:opacity-100 
                      transition-opacity duration-500 ease-out" />

      {/* Profile Section */}
      <div className="flex flex-col gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-out">
        <h2 className="font-bold border-b border-foreground inline-block mb-1 text-foreground">
          Baylosis, Ruenz Vience
        </h2>
        <p className="text-sm">Software Developer</p>
        <p className="text-sm italic">Cebu, Philippines</p>
      </div>

      {/* Resources Section */}
      <div className="flex flex-col gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-out delay-75">
        <h2 className="font-bold border-b border-foreground inline-block mb-1 text-foreground">
          Resources
        </h2>
        <Link href="https://www.figma.com" target="_blank" className="hover:text-foreground hover:underline text-xs transition-colors">Figma</Link>
        <Link href="https://react.dev" target="_blank" className="hover:text-foreground hover:underline text-xs transition-colors">React</Link>
        <Link href="https://ui.shadcn.com" target="_blank" className="hover:text-foreground hover:underline text-xs transition-colors">Shadcn</Link>
      </div>

      {/* Socials Section */}
      <div className="flex flex-col gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-out delay-150">
        <h2 className="font-bold border-b border-foreground inline-block mb-1 text-foreground">
          Socials
        </h2>
        <Link href="#" className="hover:text-foreground hover:underline text-xs transition-colors">Instagram</Link>
        <Link href="https://www.facebook.com/RuenzvienceII" target="_blank" className="hover:text-foreground hover:underline text-xs transition-colors">Facebook</Link>
        <Link href="#" className="hover:text-foreground hover:underline text-xs transition-colors">Github</Link>
      </div>
      
    </footer>
  );
}