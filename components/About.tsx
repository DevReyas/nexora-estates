export default function About() {
  return (
    <section
  id="about"
  className="py-20 bg-black text-center"
>
      <div className="max-w-6xl mx-auto">

        <h2 className="text-5xl font-bold text-white mb-8">
            About NEXORA ESTATES
        </h2>

        <p className="max-w-3xl mx-auto text-gray-400 mb-16">
          We specialize in premium real estate, connecting clients
          with exceptional properties in the world's most desirable
          locations.
        </p>

        <div className="grid md:grid-cols-3 gap-10">
          <div>
           <h3 className="text-5xl font-bold text-yellow-400">500+</h3>
            <p className="text-gray-400">Properties Sold</p>
          </div>

          <div>
            <h3 className="text-5xl font-bold mb-2">50+</h3>
            <p className="text-gray-400">Luxury Locations</p>
          </div>

          <div>
            <h3 className="text-5xl font-bold mb-2">15+</h3>
            <p className="text-gray-400">Years Experience</p>
          </div>

        </div>

      </div>
    </section>
  );
}