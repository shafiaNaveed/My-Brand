import { motion } from "framer-motion";

export default function Home() {
  return (
    <div className="pt-20 text-white overflow-hidden">

      {/* HERO */}
      <section className="min-h-screen flex flex-col justify-center items-center text-center px-6 bg-gradient-to-br from-black via-gray-900 to-black">

        <motion.h1
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-5xl md:text-6xl font-bold leading-tight"
        >
          Build Modern <span className="text-cyan-400">Websites</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="mt-6 max-w-2xl text-gray-300"
        >
          We create fast, responsive, and user-friendly websites that help businesses grow online.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-8 flex gap-4"
        >
          <button className="bg-cyan-400 text-black px-6 py-3 rounded-full hover:scale-110 transition">
            Get Started
          </button>

          <button className="border border-cyan-400 px-6 py-3 rounded-full hover:scale-110 transition">
            Learn More
          </button>
        </motion.div>
      </section>

      {/* ABOUT */}
      <motion.section
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="py-20 px-6 bg-gray-950 text-center"
      >
        <h2 className="text-4xl font-bold mb-6">What We Do</h2>
        <p className="max-w-3xl mx-auto text-gray-300">
          We build modern websites, UI/UX designs, and scalable digital solutions.
        </p>
      </motion.section>

      {/* FEATURES */}
      <section className="py-20 px-6 bg-black">
        <h2 className="text-4xl font-bold text-center mb-12">
          Our Features
        </h2>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">

          {["Responsive Design", "Fast Performance", "SEO Friendly"].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.2 }}
              viewport={{ once: true }}
              className="bg-white/5 p-6 rounded-xl hover:scale-105 transition"
            >
              <h3 className="text-xl font-semibold text-cyan-400">{item}</h3>
              <p className="mt-3 text-gray-300">
                High quality modern web experience.
              </p>
            </motion.div>
          ))}

        </div>
      </section>

      {/* SERVICES */}
      <motion.section
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="py-20 px-6 bg-gray-950 text-center"
      >
        <h2 className="text-4xl font-bold mb-12">Our Services</h2>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">

          {["Web Development", "UI/UX Design", "Maintenance"].map((item, i) => (
            <div
              key={i}
              className="bg-white/5 p-6 rounded-xl hover:scale-105 transition"
            >
              {item}
            </div>
          ))}

        </div>
      </motion.section>

      {/* CTA */}
      <motion.section
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="py-20 text-center bg-gradient-to-r from-cyan-500 to-blue-600"
      >
        <h2 className="text-4xl font-bold">
          Ready to Build Your Website?
        </h2>

        <button className="mt-6 bg-black text-white px-8 py-3 rounded-full hover:scale-110 transition">
          Contact Us
        </button>
      </motion.section>

    </div>
  );
}