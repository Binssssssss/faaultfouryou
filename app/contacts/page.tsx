"use client";

import { FaSpotify, FaFacebook, FaYoutube, FaInstagram, FaFigma } from "react-icons/fa";
import { SiX } from "react-icons/si";
import { Button } from "@/components/ui/button";

export default function ContactsPage() {
  const socials = [
    { icon: <FaSpotify size={40} />, label: "Spotify", link: "" },
    { icon: <FaFacebook size={40} />, label: "Facebook", link: "https://www.facebook.com/RuenzvienceII" },
    { icon: <FaYoutube size={40} />, label: "YouTube", link: "https://www.youtube.com/@ruenzviencebaylosis6661" },
    { icon: <FaInstagram size={40} />, label: "Instagram", link: "https://www.instagram.com/vie_nxs/" },
    { icon: <SiX size={35} />, label: "X / Twitter", link: "#" },
    { icon: <FaFigma size={40} />, label: "Figma", link: "https://www.figma.com" },
  ];

  return (
    <div className="min-h-screen w-full bg-background font-sans text-foreground selection:bg-primary/20 transition-colors duration-300">
      
      {/* --- TOP SECTION: SOCIAL GRID --- */}
      <section className="pt-32 pb-20 px-10 md:px-20 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-10">
          {socials.map((social, index) => (
            <a 
              key={index} 
              href={social.link} 
              target="_blank" 
              className="flex items-center gap-6 group cursor-pointer"
            >
              <div className="text-foreground group-hover:text-primary group-hover:scale-110 transition-all duration-300">
                {social.icon}
              </div>
              {/* Gi-update ang bar: 'bg-muted' para sa light/dark adaptation */}
              <div className="flex-1 h-14 bg-muted rounded-sm relative overflow-hidden group-hover:bg-muted/80 transition-colors flex items-center px-6 border border-border/50">
                <span className="text-foreground font-bold tracking-widest text-[10px] uppercase opacity-60 group-hover:opacity-100 transition-opacity">
                  {social.label}
                </span>
                <div className="absolute right-0 top-0 h-full w-1 bg-primary opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* --- MIDDLE SECTION: SEND A MESSAGE --- */}
      {/* Gi-update ang background ngadto sa 'bg-muted/30' para sa subtle contrast */}
      <section className="border-t border-border py-20 px-10 md:px-20 bg-muted/30">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-muted-foreground mb-4 block">
              Inquiry
            </span>
            <h2 className="text-4xl font-serif mb-6 text-foreground">
              Send a <span className="italic text-muted-foreground">Message</span>
            </h2>
            <p className="text-muted-foreground text-sm max-w-xs leading-relaxed">
              Have a project in mind or just want to say hi? Fill out the form and I'll get back to you as soon as possible.
            </p>
          </div>

          <form className="space-y-8">
            <div className="border-b border-border pb-2 focus-within:border-primary transition-colors">
              <input 
                type="text" 
                placeholder="YOUR NAME" 
                className="w-full bg-transparent outline-none text-sm font-bold tracking-widest placeholder:text-muted-foreground/40 text-foreground"
              />
            </div>
            <div className="border-b border-border pb-2 focus-within:border-primary transition-colors">
              <input 
                type="email" 
                placeholder="YOUR EMAIL" 
                className="w-full bg-transparent outline-none text-sm font-bold tracking-widest placeholder:text-muted-foreground/40 text-foreground"
              />
            </div>
            <div className="border-b border-border pb-2 focus-within:border-primary transition-colors">
              <textarea 
                placeholder="MESSAGE" 
                rows={3}
                className="w-full bg-transparent outline-none text-sm font-bold tracking-widest placeholder:text-muted-foreground/40 text-foreground resize-none"
              />
            </div>
            <Button className="w-full md:w-auto rounded-none bg-foreground text-background px-12 py-6 text-[10px] font-bold tracking-[0.3em] hover:bg-foreground/90 transition-all active:scale-95">
              SEND MESSAGE
            </Button>
          </form>
        </div>
      </section>

      {/* --- BOTTOM SECTION: CONTACT INFORMATION (Ledger Style) --- */}
      <section className="border-t border-border pt-10 pb-32 px-10 md:px-20 bg-background">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-[10px] font-bold uppercase tracking-[0.3em] text-foreground mb-10 opacity-70">
            Contact Information
          </h2>

          <div className="grid md:grid-cols-2 gap-x-20">
            <div className="space-y-6">
              {["Email: biensoybarro@gmail.com", "Phone: 0916-706-5562"].map((text, i) => (
                <div key={i} className="border-b border-border pb-2">
                  <p className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">{text}</p>
                </div>
              ))}
            </div>
            <div className="space-y-6 mt-6 md:mt-0">
              {["Location: Buagsong, Cordova, Cebu PH", "Status: Available"].map((text, i) => (
                <div key={i} className="border-b border-border pb-2">
                  <p className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <div className="w-full bg-background py-6 text-center border-t border-border">
         <p className="text-[9px] font-black tracking-[0.5em] text-muted-foreground/40 uppercase">
            Walang Galaw • 2026
         </p>
      </div>
    </div>
  );
}