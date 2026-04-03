export default function ContactsPage() {
  return (
    <div className="w-full h-screen flex flex-col items-center justify-center bg-black text-white px-4 overflow-hidden">
      
      {/* Container with Entry Animation */}
      <div className="text-center space-y-6 animate-in fade-in zoom-in duration-700">
        
        {/* Main Name - Static but bold */}
        <h1 className="text-4xl md:text-7xl font-black tracking-tighter uppercase leading-none">
          MY NAME IS <span className="text-gray-500">VIENCE</span>
        </h1>
        
        {/* The Joke - With a Bounce and Color Change */}
        <p className="text-xl md:text-3xl font-light italic text-gray-400 animate-bounce delay-500">
          ...BUT YOU CAN <span className="text-white font-bold not-italic underline decoration-white/30">CALL ME LATER 0922 AYG TUO</span>
        </p>
        
        {/* Animated Divider Line */}
        <div className="w-24 h-1 bg-white mx-auto mt-10 animate-pulse"></div>

      </div>

      {/* Decorative Floating Circle (Optional for extra flavor) */}
      <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-white/5 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-white/5 rounded-full blur-3xl animate-pulse delay-700"></div>

    </div>
  )
}