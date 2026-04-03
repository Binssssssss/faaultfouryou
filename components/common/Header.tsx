"use client";

import * as React from "react";
import Link from "next/link";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export function ModeToggle() {
  const { setTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);

  // Importante ni para dili mag-error ang hydration sa Next.js
  React.useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return <div className="w-10 h-10" />; 

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="icon" className="cursor-pointer bg-transparent">
          <Sun className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
          <Moon className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
          <span className="sr-only">Toggle theme</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem onClick={() => setTheme("light")} className="cursor-pointer">
          Light
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => setTheme("dark")} className="cursor-pointer">
          Dark
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => setTheme("system")} className="cursor-pointer">
          System
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export function Header() {
  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-border px-6 py-4">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        
        {/* LEFT SIDE: Profile */}
        <div className="flex items-center gap-3">
          <a href="https://www.facebook.com/RuenzvienceII" target="_blank" rel="noopener noreferrer">
            <div className="w-10 h-10 bg-muted rounded-full overflow-hidden border border-border hover:scale-105 transition-transform flex items-center justify-center">
              <img src="/avatar.jpg" alt="RB" className="w-full h-full object-cover" />
            </div>
          </a>
          <div className="hidden sm:block">
            <h3 className="font-bold text-sm leading-none text-foreground">Ruenz Vience B. Baylosis</h3>
            <p className="text-[10px] text-muted-foreground font-medium uppercase tracking-tighter">BSIT-3A</p>
          </div>
        </div>

        {/* RIGHT SIDE: Nav & Toggle */}
        <div className="flex items-center gap-4 md:gap-8">
          <nav className="flex gap-4 md:gap-8 text-[10px] font-bold uppercase tracking-widest">
            <Link href="/" className="text-muted-foreground hover:text-foreground transition-colors">Home</Link>
            <Link href="/about" className="text-muted-foreground hover:text-foreground transition-colors">About</Link>
            <Link href="/projects" className="text-muted-foreground hover:text-foreground transition-colors">Projects</Link>
            <Link href="/contacts" className="text-muted-foreground hover:text-foreground transition-colors">Contact</Link>
          </nav>

          <div className="border-l border-border pl-4">
            {/* Kani ray tawgon nimo, ayaw na i-duplicate ang DropdownMenu code dinhi */}
            <ModeToggle />
          </div>
        </div>
      </div>
    </header>
  );
}