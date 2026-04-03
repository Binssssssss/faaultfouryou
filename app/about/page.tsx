"use client";

import { Button } from "@/components/ui/button";

export default function AboutPage() {
  return (
    <div className="relative w-full min-h-screen bg-background text-foreground font-sans selection:bg-primary/20 transition-colors duration-300">
      
      {/* SOFT GRAYISH BLUR LAYER - Adjusted opacity for dark mode */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-5 dark:opacity-10 blur-3xl scale-105 pointer-events-none"
        style={{ backgroundImage: "url('/about.jpg')" }}
      />

      {/* CONTENT AREA */}
      <div className="relative z-10 container mx-auto px-8 py-24 md:py-40 flex flex-col lg:flex-row gap-16 items-center">
        
        {/* LEFT: The "Journal" Entry */}
        <div className="flex-1 space-y-10 animate-in fade-in slide-in-from-bottom-8 duration-1000">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-border"></span>
              <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-muted-foreground">
                The Persona
              </span>
            </div>
            <h1 className="text-5xl md:text-7xl font-serif italic font-light text-foreground leading-tight">
              Call me <span className="text-muted-foreground not-italic font-semibold dark:text-foreground">Vience</span>
            </h1>
          </div>

          <div className="space-y-8 max-w-xl text-lg md:text-xl text-muted-foreground leading-relaxed font-light">
            <p>
              I bridge the gap between complex logic and <span className="text-foreground italic font-medium">minimalist aesthetics</span>. 
              My approach to IT is grounded in the belief that the best technology is 
              the kind that disappears into the background.
            </p>
            
            <p>
              I focus on <span className="underline decoration-border underline-offset-8">functional simplicity</span>, 
              ensuring that every line of code serves a purpose and every pixel has a place. 
            </p>

            <p className="text-[10px] font-mono text-muted-foreground/60 tracking-[0.5em] pt-4">
              #WALANG GALAW • 2026
            </p>
          </div>

          <Button className="rounded-full px-10 h-14 bg-foreground text-background hover:bg-foreground/90 shadow-xl shadow-foreground/5 transition-all border border-border">
           <a href="/contacts"> Get in touch</a>
          </Button>
        </div>

        {/* RIGHT: Tech Stack "Cards" */}
        <div className="w-full lg:max-w-105 space-y-6">
          <h2 className="text-[10px] font-black uppercase tracking-widest text-muted-foreground pl-4">Toolbox</h2>
          
          <div className="grid grid-cols-1 gap-4">
            {[
              { name: "React", desc: "Core Logic", level: "Learning" },
              { name: "Tailwind", desc: "Visual System", level: "Learning" },
              { name: "Figma", desc: "Version Control", level: "Daily" },
              { name: "Next.js", desc: "Framework", level: "Exploring" }
            ].map((stack) => (
              <div
                key={stack.name}
                /* bg-card and border-border will now react to dark mode */
                className="group p-6 bg-card/50 dark:bg-card/30 backdrop-blur-sm border border-border rounded-3xl hover:bg-muted/80 hover:border-primary/50 hover:-translate-y-1 transition-all duration-500"
              >
                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="text-xl font-serif font-medium text-foreground group-hover:text-primary transition-colors">
                      {stack.name}
                    </h3>
                    <p className="text-xs text-muted-foreground mt-1">{stack.desc}</p>
                  </div>
                  <div className="text-[9px] font-bold py-1 px-3 bg-muted rounded-full text-muted-foreground group-hover:bg-foreground group-hover:text-background transition-all">
                    {stack.level.toUpperCase()}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        
      </div>
    </div>
  );
}