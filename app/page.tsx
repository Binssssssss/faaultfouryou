export default function HomePage() {
  return (
    <div>
      <div
        className= "relative w-full h-screen bg-cover bg-center bg-no-repeat bg-fixed "
        style={{ backgroundImage: "url('/ruenz.jpg')" }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/60 "></div>

        {/* Content */}
        <div className="relative z-10 flex items-center justify-start h-full pl-10 md:pl-20 text-left">
          <div className="flex flex-col items-start text-left text-white max-w-lg animate-fadeIn">
            <h1 className="text-5xl font-bold mb-5 w-auto">
              Hi, I{"'"}m <u>Vience Baylosis</u>
            </h1>
            <p className="text-lg opacity-90">
              IT Student passionate about building websites, exploring tech,
              and creating clean UI designs.
            </p>

            <button className="mt-6 px-6 py-3 bg-transparent text-gray-200 rounded-2xl font-semibold cursor-pointer hover:bg-gray-600 transition duration-500">
              View My Work
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}