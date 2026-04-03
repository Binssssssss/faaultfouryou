"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function AboutInformation() {
  return (
    <div className="w-full bg-background font-sans text-foreground selection:bg-primary/20 transition-colors duration-300">
      
      {/* --- SECTION 02: INFORMATION --- */}
      {/* Gidugangan og 'bg-gradient-to-b' para sa saktong rendering */}
      <section className="relative pt-24 pb-40 px-10 md:px-20 from-background via-muted/5 to-muted/20 border-t border-border">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-3 mb-16">
            {/* Gi-fix ang h-1px ngadto sa h-[1px] */}
            <span className="h-[1px w-8 bg-primary/60"></span>
            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-muted-foreground block">
              Information Section
            </span>
          </div>

          {/* Wide Ledger Content - Gi-enhance ang border visibility */}
          <div className="space-y-0 mb-20 border-t border-border/60"> 
            {[1, 2, 3, 4, 5].map((i) => (
              <div 
                key={i} 
                className="group border-b border-border/80 dark:border-border/40 py-6 hover:bg-muted/30 transition-all duration-300"
              >
                <div className="flex items-center justify-between">
                   {i === 1 ? (
                     <>
                        <span className="text-base font-medium text-foreground group-hover:translate-x-1 transition-transform">
                          Currently studying BSIT-3A
                        </span>
                        <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground/80">
                          Location: PH
                        </span>
                     </>
                   ) : (
                     <span className="text-[9px] font-bold opacity-20 group-hover:opacity-60 group-hover:translate-x-1 uppercase tracking-[0.4em] text-muted-foreground transition-all">
                       Log Entry 0{i} // System_Ready
                     </span>
                   )}
                </div>
              </div>
            ))}
          </div>

          {/* Future Possible Section */}
          <div className="pt-20">
            <div className="flex items-center gap-3 mb-4 text-primary">
              <span className="text-[10px] font-black uppercase tracking-[0.3em] block">
                Future Possible
              </span>
            </div>
            <h2 className="text-3xl font-serif italic mb-12 text-foreground">Project</h2>
            
            {/* Project Cards - Gi-fix ang divider line ug rotation icon */}
            <div className="grid gap-6">
              
              {[
                { title: "Portfolio [First Semester]", tech: "Next.js 15" },
              ].map((item, idx) => (
               <div 
                  key={idx} 
                  className="group relative bg-card hover:bg-muted/50 p-8 rounded-3xl border border-border shadow-sm flex justify-between items-center hover:scale-[1.01] transition-all duration-500 cursor-pointer"
                >
                  <div className="space-y-5 w-2/3">
                    <h3 className="text-xl font-medium text-foreground group-hover:text-primary transition-colors">
                      {item.title}
                    </h3>
                    {/* Gi-fix: h-[1px] ug dark:bg-border/60 para mas klaro ang line divider */}
                    <div className="h-1px w-full bg-border/80 dark:bg-border/60 group-hover:bg-primary/40 transition-colors"></div>
                    <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">
                      Tech Stack: <span className="text-foreground/70">{item.tech}</span>
                    </p>
                  </div>
                  
                  <div className="flex items-center gap-6">
                    <div className="hidden sm:block text-[9px] font-black text-muted-foreground opacity-0 group-hover:opacity-100 group-hover:translate-x-0 translate-x-4 transition-all">
                     <a href="https://ruenzviencebaylosis.vercel.app/home"> VIEW DETAILS</a>
                    </div>
                    {/* Gi-fix: group-hover:-rotate-45 imbes rotate-45deg */}
                    <div className="p-4 bg-foreground text-background rounded-full group-hover:-rotate-45 transition-transform duration-500 shadow-lg shadow-foreground/5">
                     <ArrowRight size={20} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Footer Label */}
      <div className="bg-muted/20 py-10 text-center border-t border-border/40">
        <span className="text-[10px] font-black tracking-[0.8em] text-muted-foreground/30 uppercase">
          #WALANG GALAW • DEVELOPED BY VIENCE
        </span>
      </div>
    </div>
  );
}