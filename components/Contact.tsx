export default function Contact() {
return ( <section
   id="contact"
   className="py-20 bg-black px-6"
 > <div className="max-w-4xl mx-auto text-center">

```
    <h2 className="text-5xl font-bold mb-6 text-white">
      Get In Touch
    </h2>

    <p className="text-gray-400 mb-12">
      Looking for your dream property? Let's connect.
    </p>

    <form className="space-y-6">

      <input
        type="text"
        placeholder="Your Name"
        className="
          w-full
          p-4
          bg-zinc-900
          border
          border-white/10
          rounded-lg
          text-white
          outline-none
        "
      />

      <input
        type="email"
        placeholder="Your Email"
        className="
          w-full
          p-4
          bg-zinc-900
          border
          border-white/10
          rounded-lg
          text-white
          outline-none
        "
      />

      <textarea
        placeholder="Your Message"
        rows={5}
        className="
          w-full
          p-4
          bg-zinc-900
          border
          border-white/10
          rounded-lg
          text-white
          outline-none
        "
      />

      <button
        className="
          bg-yellow-400
          text-black
          px-8
          py-4
          rounded-lg
          font-semibold
          hover:scale-105
          transition
        "
      >
        Send Message
      </button>

    </form>

  </div>
</section>
);
}
