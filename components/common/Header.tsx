import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
export function Header() {
  return (


    <header className="group fixed top-0 left-0 w-full z-50 flex justify-center items-center px-6 py-4 font-serif tracking-wide text-gray-50 text-lg">
<div>
  <a href="https://www.facebook.com/RuenzvienceII">
      <Avatar className="right-110">
        <AvatarImage src="avatar.jpg" alt="@shadcn" />
        <AvatarFallback>CN</AvatarFallback>
      </Avatar>
      </a>
</div>
      {/* BACKGROUND LAYER: Fades in/out */}
      <div className="absolute inset-0 -z-10 rounded-b-3xl 
                      bg-linear-to-b from-black/80 to-transparent 
                      opacity-0 group-hover:opacity-100 
                      transition-opacity duration-500 ease-out" />

      {/* BUTTONS CONTAINER: Also fades in/out on header hover */}
      <div className="flex space-x-5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-out">
        <a href="/" className="bg-transparent px-3 py-1 rounded-lg hover:bg-gray-700/50 transition duration-300">Home</a>
        <a href="/about" className="bg-transparent px-3 py-1 rounded-lg hover:bg-gray-700/50 transition duration-300">About</a>
        <a href="/projects" className="bg-transparent px-3 py-1 rounded-lg hover:bg-gray-700/50 transition duration-300">Projects</a>
        <a href="/contacts" className="bg-transparent px-3 py-1 rounded-lg hover:bg-gray-700/50 transition duration-300">Contacts</a>
      </div>

    </header>
  );
}