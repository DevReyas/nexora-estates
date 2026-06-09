export default function Footer() {
  return (
    <footer className="bg-[#080808] pt-16 pb-8">
      <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-10">

        <div>
          <h3 className="text-2xl font-bold mb-4">
            NEXORA ESTATES
          </h3>

          <p className="text-gray-400">
            Premium real estate solutions for luxury living and timeless elegance.
          </p>
        </div>

        <div>
          <h3 className="text-xl font-semibold mb-4">
            Quick Links
          </h3>

          <ul className="space-y-2 text-gray-400">
            <li>Home</li>
            <li>Properties</li>
            <li>About</li>
            <li>Contact</li>
          </ul>
        </div>

        <div>
          <h3 className="text-xl font-semibold mb-4">
            Contact Info
          </h3>

          <p className="text-gray-400">
            info@nexoraestates.com
          </p>

          <p className="text-gray-400">
            +91 9488615025
          </p>

          <p className="text-gray-400">
            Trichy, Tamil Nadu
          </p>
        </div>

      </div>

      <div className="text-center text-gray-500 mt-10 pt-6 border-t border-zinc-800">
        © 2026 NEXORA ESTATES. All Rights Reserved.
      </div>
    </footer>
  );
}