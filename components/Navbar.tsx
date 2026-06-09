export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 bg-black/70 backdrop-blur-md border-b border-white/20">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-8 py-5">
        <h1 className="text-3xl font-bold text-white">
          NEXORA ESTATES
        </h1>

        <div className="flex gap-8 text-white font-medium">
          <a
  href="#home"
  className="hover:text-yellow-400 transition duration-300"
>
  Home
</a>

<a
  href="#properties"
  className="hover:text-yellow-400 transition duration-300"
>
  Properties
</a>

<a
  href="#about"
  className="hover:text-yellow-400 transition duration-300"
>
  About
</a>

<a
  href="#contact"
  className="hover:text-yellow-400 transition duration-300"
>
  Contact
</a>
        </div>
      </div>
    </nav>
  );
}