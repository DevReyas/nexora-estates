"use client";

import { motion } from "framer-motion";

export default function Hero() {
return ( <section
   id="home"
   className="relative h-screen overflow-hidden"
 >
{/* Animated Background */}
<motion.div
animate={{
scale: [1, 1.08, 1],
rotate: [0, 1, 0],
}}
transition={{
duration: 20,
repeat: Infinity,
ease: "easeInOut",
}}
className="absolute inset-0"
>
<div
className="w-full h-full bg-cover bg-center"
style={{
backgroundImage:
"url('https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1920&q=80')",
}}
/>
</motion.div>
  {/* Dark Luxury Overlay */}
  <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/50 to-black/80" />

  {/* Gold Glow Effect */}
  <motion.div
    animate={{
      opacity: [0.2, 0.5, 0.2],
    }}
    transition={{
      duration: 6,
      repeat: Infinity,
    }}
    className="
      absolute
      inset-0
      bg-gradient-to-r
      from-yellow-500/10
      via-transparent
      to-yellow-500/10
    "
  />

  {/* Content */}
  <div className="relative z-10 h-full flex flex-col justify-center items-center text-center px-6">

    <motion.p
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="
        uppercase
        tracking-[12px]
        text-yellow-400
        mb-6
        font-medium
      "
    >
      NEXORA ESTATES
    </motion.p>

    <motion.h1
      initial={{ opacity: 0, y: 80 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
      className="
        text-6xl
        md:text-8xl
        lg:text-9xl
        font-extrabold
        text-white
        leading-none
        mb-8
      "
    >
      Luxury Living
      <br />
      Redefined
    </motion.h1>

    <motion.p
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{
        delay: 0.5,
        duration: 1,
      }}
      className="
        max-w-2xl
        text-lg
        md:text-xl
        text-gray-300
        leading-relaxed
        mb-10
      "
    >
      Discover exceptional properties crafted for
      modern luxury, comfort, and timeless elegance.
    </motion.p>

    <div className="flex flex-col sm:flex-row gap-4">

      <motion.button
        whileHover={{
          scale: 1.05,
        }}
        className="
          px-8
          py-4
          rounded-full
          bg-yellow-400
          text-black
          font-semibold
          shadow-xl
        "
      >
        Explore Properties
      </motion.button>

      <motion.button
        whileHover={{
          scale: 1.05,
        }}
        className="
          px-8
          py-4
          rounded-full
          border
          border-white/20
          backdrop-blur-md
          text-white
        "
      >
        View Collection
      </motion.button>

    </div>

  </div>
</section>
);
}
