"use client";

import { motion } from "framer-motion";

export default function FeaturedProperties() {
return ( <section
   id="properties"
   className="py-32 bg-black px-6"
 >
<motion.h2
initial={{ opacity: 0, y: 40 }}
whileInView={{ opacity: 1, y: 0 }}
viewport={{ once: true }}
transition={{ duration: 0.8 }}
className="
text-5xl
md:text-6xl
font-bold
text-center
mb-16
text-white
"
>
Featured Properties
</motion.h2>
  <div className="grid md:grid-cols-3 gap-10 max-w-7xl mx-auto">

    {/* Card 1 */}
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      whileHover={{
        scale: 1.05,
        rotateY: 10,
        rotateX: 6,
        y: -15,
      }}
      style={{
        transformStyle: "preserve-3d",
      }}
      className="
        bg-white/5
        backdrop-blur-xl
        border
        border-white/10
        rounded-3xl
        overflow-hidden
        cursor-pointer
        shadow-xl
        hover:shadow-[0_25px_60px_rgba(255,255,255,0.15)]
        transition-all
        duration-500
      "
    >
      <div className="overflow-hidden">
        <motion.img
          src="https://images.unsplash.com/photo-1568605114967-8130f3a36994"
          alt="Modern Villa"
          whileHover={{ scale: 1.12 }}
          transition={{ duration: 0.7 }}
          className="w-full h-72 object-cover"
        />
      </div>

      <div className="p-8">
        <h3 className="text-3xl font-bold text-white">
          Modern Villa
        </h3>

        <p className="text-gray-400 mt-3">
          5 Beds • 4 Baths • Pool
        </p>

        <p className="text-3xl font-bold text-yellow-400 mt-5">
          $2.5M
        </p>
      </div>
    </motion.div>

    {/* Card 2 */}
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 1 }}
      whileHover={{
        scale: 1.05,
        rotateY: 10,
        rotateX: 6,
        y: -15,
      }}
      style={{
        transformStyle: "preserve-3d",
      }}
      className="
        bg-white/5
        backdrop-blur-xl
        border
        border-white/10
        rounded-3xl
        overflow-hidden
        cursor-pointer
        shadow-xl
        hover:shadow-[0_25px_60px_rgba(255,255,255,0.15)]
        transition-all
        duration-500
      "
    >
      <div className="overflow-hidden">
        <motion.img
          src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750"
          alt="Luxury Mansion"
          whileHover={{ scale: 1.12 }}
          transition={{ duration: 0.7 }}
          className="w-full h-72 object-cover"
        />
      </div>

      <div className="p-8">
        <h3 className="text-3xl font-bold text-white">
          Luxury Mansion
        </h3>

        <p className="text-gray-400 mt-3">
          8 Beds • 6 Baths • Garden
        </p>

        <p className="text-3xl font-bold text-yellow-400 mt-5">
          $5.8M
        </p>
      </div>
    </motion.div>

    {/* Card 3 */}
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 1.2 }}
      whileHover={{
        scale: 1.05,
        rotateY: 10,
        rotateX: 6,
        y: -15,
      }}
      style={{
        transformStyle: "preserve-3d",
      }}
      className="
        bg-white/5
        backdrop-blur-xl
        border
        border-white/10
        rounded-3xl
        overflow-hidden
        cursor-pointer
        shadow-xl
        hover:shadow-[0_25px_60px_rgba(255,255,255,0.15)]
        transition-all
        duration-500
      "
    >
      <div className="overflow-hidden">
        <motion.img
          src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c"
          alt="Ocean View House"
          whileHover={{ scale: 1.12 }}
          transition={{ duration: 0.7 }}
          className="w-full h-72 object-cover"
        />
      </div>

      <div className="p-8">
        <h3 className="text-3xl font-bold text-white">
          Ocean View House
        </h3>

        <p className="text-gray-400 mt-3">
          6 Beds • 5 Baths • Sea View
        </p>

        <p className="text-3xl font-bold text-yellow-400 mt-5">
          $4.2M
        </p>
      </div>
    </motion.div>

  </div>
</section>
);
}
