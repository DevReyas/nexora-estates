export default function Testimonials() {
  return (
    <section className="py-20 bg-black"
    >
     <h2 className="text-5xl font-bold text-center mb-16">
        What Our Clients Say
      </h2>

      <div className="grid md:grid-cols-3 gap-8">
        <div className="bg-black p-8 rounded-xl">
          <p className="text-gray-300 mb-6">
            "Exceptional service and stunning properties. Highly recommended."
          </p>
          <h3 className="font-bold">John Anderson</h3>
        </div>

        <div className="bg-black p-8 rounded-xl">
          <p className="text-gray-300 mb-6">
            "The buying experience was smooth and professional from start to finish."
          </p>
          <h3 className="font-bold">Sarah Williams</h3>
        </div>

        <div className="bg-black p-8 rounded-xl">
          <p className="text-gray-300 mb-6">
            "Found my dream home through Elysian Estates. Outstanding support."
          </p>
          <h3 className="font-bold">Michael Brown</h3>
        </div>
      </div>
    </section>
  );
}