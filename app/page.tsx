"use client";

import { Button } from "@/components/ui/button";

export default function Portfolio() {
  return (
    // Gi-dugangan og subtle gradient para naay "depth" sa dark mode
    <div className="min-h-screen from-background to-muted/20 text-foreground font-sans selection:bg-primary/20 transition-colors duration-500">
      
      {/* --- INTRODUCTION SECTION --- */}
      <section className="pt-40 pb-20 px-6 max-w-7xl mx-auto">
        <span className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground/70 mb-12 block">
          01 / Introduction
        </span>
        
        <div className="grid md:grid-cols-2 gap-16 items-start">
          <div className="relative">
            {/* Gi-dugangan og border opacity para mo-shimmer sa dark mode */}
            <div className="w-full bg-muted rounded-3xl border border-border/60 overflow-hidden shadow-2xl">
               <img 
                src="/ruenz.jpg" 
                alt="Profile" 
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700 ease-in-out"
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).src = "https://via.placeholder.com/400x500?text=Profile";
                }}
              />
            </div>
          </div>

          <div className="space-y-8">
            <h1 className="text-6xl md:text-7xl font-serif font-medium leading-[1.1] tracking-tight text-foreground">
              Hi, Ruenz Vience <br />
              <span className="italic text-muted-foreground/80 font-normal">Barro Baylosis</span>
            </h1>
            <div className="space-y-6 text-muted-foreground text-xl leading-relaxed max-w-md">
              <p>
                Dedicated <span className="text-foreground font-medium underline underline-offset-4 decoration-primary/30">IT Student</span> building modern web solutions with a focus on clean code and intuitive design.
              </p>
            </div>
            
            <div className="flex flex-wrap gap-4 pt-6">
               <Button className="rounded-full px-10 h-14 bg-foreground text-background hover:bg-foreground/90 text-sm font-bold tracking-wide transition-all active:scale-95 shadow-lg shadow-foreground/5">
                <a href="/contacts"> GET IN TOUCH</a>
               </Button>
               
               <div className="flex items-center gap-8 px-4">
                  <a href="https://github.com/Binssssssss" className="text-[10px] font-bold tracking-[0.2em] text-muted-foreground hover:text-foreground transition-colors border-b border-transparent hover:border-foreground pb-1">GITHUB</a>
                  <a href="https://www.linkedin.com/in/baylosis-ruenz-vience-27845a400/" className="text-[10px] font-bold tracking-[0.2em] text-muted-foreground hover:text-foreground transition-colors border-b border-transparent hover:border-foreground pb-1">LINKEDIN</a>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- INFORMATION SECTION --- */}
      {/* 'bg-muted/40' para dili mawala ang boundary sa dark mode */}
      <section className="py-32 px-6 bg-muted/40 backdrop-blur-sm border-t border-border/50">
        <div className="max-w-7xl mx-auto">
          <span className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground/70 mb-16 block">
            02 / Information
          </span>
          
          <div className="grid md:grid-cols-2 gap-20">
            <div className="space-y-12">
              <div className="text-foreground">
                <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] mb-6 text-primary/80">Background</h4>
                <p className="text-muted-foreground text-xl leading-relaxed font-light">
                  Currently pursuing a degree in Information Technology, I specialize in the intersection of design and functionality. I aim to create digital experiences that are as fast as they are beautiful.
                </p>
              </div>
              
              <div className="grid grid-cols-2 gap-8 text-foreground">
                {/* Gi-ilisdan og bg-card para mo-pop up sa dark background */}
                <div className="p-6 rounded-2xl bg-card border border-border shadow-sm group hover:border-primary/30 transition-colors">
                  <h5 className="font-serif text-5xl mb-1">1</h5>
                  <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Projects</p>
                </div>
                <div className="p-6 rounded-2xl bg-card border border-border shadow-sm group hover:border-primary/30 transition-colors">
                  <h5 className="font-serif text-5xl mb-1">3rd</h5>
                  <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Year Level</p>
                </div>
              </div>
            </div>

            {/* Specialized Skills */}
            <div className="bg-card/80 backdrop-blur-md p-10 rounded-3xl border border-border shadow-xl text-card-foreground">
               <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] mb-10 opacity-60">Specialization</h4>
               <ul className="space-y-6">
                  {['Web Development', 'UI/UX Design', 'System Analysis', 'Database Admin'].map((skill) => (
                    <li key={skill} className="group border-b border-border/40 pb-4 last:border-0 hover:border-primary/40 transition-colors">
                      <div className="flex justify-between items-center">
                        <span className="font-medium text-foreground group-hover:text-primary transition-colors">{skill}</span>
                        <span className="text-[9px] font-bold text-muted-foreground/60 uppercase tracking-tight">
                          ○ Still Learning
                        </span>
                      </div>
                    </li>
                  ))}
               </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Subtle Footer */}
      <footer className="py-12 text-center opacity-30">
        <p className="text-[9px] font-black tracking-[1em] uppercase">Ruenz Vience • 2026</p>
      </footer>
    </div>
  );
}