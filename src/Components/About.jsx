import { motion } from "framer-motion";

export default function About() {
  return (
    <div className="pt-20 text-white overflow-hidden">

      {/* HERO */}
      <section className="py-20 text-center bg-gradient-to-br from-black via-gray-900 to-black px-6">

        <motion.h1
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-5xl font-bold"
        >
          About <span className="text-cyan-400">Us</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="mt-6 max-w-2xl mx-auto text-gray-300"
        >
          We build modern, high-performance websites that help businesses grow and succeed.
        </motion.p>

      </section>

      {/* ABOUT CONTENT */}
      <motion.section
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="py-20 px-6 bg-gray-950 text-center"
      >
        <h2 className="text-4xl font-bold mb-6">Who We Are</h2>
        <p className="text-gray-300 max-w-4xl mx-auto leading-relaxed">
          Our team specializes in creating responsive, user-friendly, and visually appealing websites.
          We combine modern technologies with creative design to deliver digital solutions.
        </p>
      </motion.section>

      {/* MISSION & VISION */}
      <section className="py-20 px-6 bg-black">

        <div className="grid md:grid-cols-2 gap-10 max-w-6xl mx-auto">

          <motion.div
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="bg-white/5 p-8 rounded-xl hover:scale-105 transition"
          >
            <h3 className="text-2xl font-semibold text-cyan-400">Our Mission</h3>
            <p className="mt-4 text-gray-300">
              To provide high-quality web solutions that empower businesses and help them grow online.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="bg-white/5 p-8 rounded-xl hover:scale-105 transition"
          >
            <h3 className="text-2xl font-semibold text-cyan-400">Our Vision</h3>
            <p className="mt-4 text-gray-300">
              To become a leading digital agency known for innovation and creativity.
            </p>
          </motion.div>

        </div>
      </section>

      {/* TEAM */}
      <section className="py-20 px-6 bg-gray-950 text-center">

        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-4xl font-bold mb-12"
        >
          Our Team
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">

          {["Web Developer", "UI/UX Designer", "SEO Expert"].map((role, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
              viewport={{ once: true }}
              className="bg-white/5 p-6 rounded-xl hover:scale-105 transition"
            >
              <h3 className="text-xl font-semibold text-cyan-400">{role}</h3>
              <p className="mt-2 text-gray-300">
                Professional in building modern digital solutions.
              </p>
            </motion.div>
          ))}

        </div>
      </section>

      {/* CTA */}
      <motion.section
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="py-20 text-center bg-gradient-to-r from-cyan-500 to-blue-600"
      >
        <h2 className="text-4xl font-bold">
          Want to Work With Us?
        </h2>

        <p className="mt-4 text-lg">
          Let’s build something amazing together.
        </p>

        <button className="mt-6 bg-black text-white px-8 py-3 rounded-full hover:scale-110 transition">
          Contact Us
        </button>
      </motion.section>

      {/* FOOTER */}
      <footer className="bg-black text-center py-6 text-gray-400">
        © 2026 MyBrand. All rights reserved.
      </footer>

    </div>
  );
}