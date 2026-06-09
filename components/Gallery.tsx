export default function Gallery() {
  return (
    <section className="py-20 bg-black">
      
     <h2 className="text-5xl font-bold text-center mb-16">
  Property Gallery
</h2>

      <div className="grid md:grid-cols-3 gap-6">
        <img
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c"
          alt="Property"
          className="rounded-xl h-80 w-full object-cover hover:scale-105 transition duration-300"
        />

        <img
          src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c"
          alt="Property"
          className="rounded-xl h-80 w-full object-cover hover:scale-105 transition duration-300"
        />

        <img
          src="https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde"
          alt="Property"
          className="rounded-xl h-80 w-full object-cover hover:scale-105 transition duration-300"
        />
      </div>
    </section>
  );
}