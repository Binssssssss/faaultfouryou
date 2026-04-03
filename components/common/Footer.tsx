export function Footer() {
  return (
    <footer className="group fixed bottom-0 left-0 w-full flex gap-40 items-start justify-center p-8 text-gray-400 z-50 bg-transparent">
      
      {/* This layer handles the smooth Fade IN and Fade OUT */}
      <div className="absolute inset-0 -z-10  bg-linear-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-out" />

      <div className="flex flex-col space-x-5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-out" >
        <h2 className="font-bold border-b border-white inline-block mb-1 text-white">Baylosis, Ruenz Vience</h2>
        <p>Software Developer</p>
        <p>Cebu, Philippines</p>
      </div>

      <div className="flex flex-col space-x-5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-out">
        <h2 className="font-bold border-b border-white inline-block mb-1 text-white">Resources</h2>
        <a href="#" className="hover:underline text-sm">Figma</a>
        <a href="#" className="hover:underline text-sm">React</a>
        <a href="#" className="hover:underline text-sm">ShadCn</a>
      </div>

      <div className="flex flex-col space-x-5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-out">
        <h2 className="font-bold border-b border-white inline-block mb-1 text-white">Socials</h2>
        <a href="#" className="hover:underline text-sm">Instagram</a>
        <a href="#" className="hover:underline text-sm">Facebook</a>
        <a href="#" className="hover:underline text-sm">Github</a>
      </div>
    </footer>
  );
}