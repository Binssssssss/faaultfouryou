export default function AboutPage() {
  return (
    <div className="relative w-full h-screen overflow-hidden bg-black">
      {/* BACKGROUND LAYER - This is what gets blurred */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat blur-md scale-110"
        style={{ backgroundImage: "url('/about.jpg')" }}
      >
        {/* OVERLAY - Darkens the image so text pops */}
        <div className="absolute inset-0 bg-black/60"></div>
      </div>

      {/* CONTENT AREA - Stays sharp because it's outside the blur div */}
      <div className="relative z-10 flex items-start justify-center h-full px-5 md:px-15 text-white">
        
        <div className="max-w-3xl space-y-6 pt-50 animate-fadeIn">
          <h1 className="text-4xl md:text-6xl font-bold-white tracking-wide pl-6 border-b border-white mb-5">
           Call me Vience <br />
          </h1>
          <p className="text-lg md:text-xl text-gray-300 leading-relaxed font-light">
            I build high-performance, scalable digital products
            that connect web and mobile seamlessly. With three years
            of experience spanning freelance and corporate projects,
            I focus on merging clean architecture with exceptional
            accessibility. 

            #WALANG GALAW
          </p>
          
        </div>
         <div className=" z-10 flex flex-col mt-25 mb-25 shadow-lg bg-red h-full px-10 md:px-24 text-white">
            <h2 className="m-5 w-25 font-bold border-b border-white inline-block mb-1 text-white">Tech Stacks</h2>
            <div className="flex flex-col mt-5">
                <h1 className="bg-linear-to-b from-black/70 to-transparent px-20 py-3 m-5"><a href="https://react.dev/">React</a></h1>
                <h1 className="bg-linear-to-b from-black/70 to-transparent px-20 py-3 m-5"><a href="https://tailwindcss.com/">Tailwind</a></h1>
                <h1 className="bg-linear-to-b from-black/70 to-transparent px-20 py-3 m-5"><a href="https://github.com/">Github</a></h1>
                <h1 className="bg-linear-to-b from-black/70 to-transparent px-20 py-3 m-5"><a href="https://www.vivamax.net/">Vivamax</a></h1>
                
            </div>
        </div>  
      </div>
     
    </div>
  );
}