export default function Stats() {
  return (
    <section className="bg-zinc-900 text-white py-20 px-10">
      <div className="grid md:grid-cols-3 gap-8 mt-12">
        <div>
          <h2 className="text-5xl font-bold">500+</h2>
          <p className="text-gray-400 mt-2">Luxury Properties</p>
        </div>

        <div>
          <h2 className="text-5xl font-bold">1000+</h2>
          <p className="text-gray-400 mt-2">Happy Clients</p>
        </div>

        <div>
          <h2 className="text-5xl font-bold">25+</h2>
          <p className="text-gray-400 mt-2">Years Experience</p>
        </div>

        <div>
          <h2 className="text-5xl font-bold">50+</h2>
          <p className="text-gray-400 mt-2">Awards Won</p>
        </div>
      </div>
    </section>
  );
}