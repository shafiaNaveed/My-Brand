import { motion } from "framer-motion";

export default function Services() {
  const services = [
    {
      title: "Web Development",
      desc: "Fast, scalable and modern websites using React & Tailwind.",
    },
    {
      title: "UI/UX Design",
      desc: "Beautiful and user-focused interface designs for better engagement.",
    },
    {
      title: "SEO Optimization",
      desc: "Improve ranking and get more organic traffic on Google.",
    },
    {
      title: "Website Maintenance",
      desc: "Regular updates, security and performance improvements.",
    },
    {
      title: "E-Commerce Solutions",
      desc: "Complete online store with payment integration and dashboard.",
    },
    {
      title: "Brand Identity",
      desc: "Logos, colors, and full branding system for your business.",
    },
  ];

  return (
    <div className="pt-20 text-white bg-black overflow-hidden">

      {/* HERO */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="py-20 text-center bg-gradient-to-br from-black via-gray-900 to-black px-6"
      >
        <h1 className="text-5xl font-bold">
          Our <span className="text-cyan-400">Services</span>
        </h1>

        <p className="mt-6 max-w-2xl mx-auto text-gray-300">
          We provide complete digital solutions to help businesses grow and scale.
        </p>
      </motion.section>

      {/* SERVICES GRID */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">

          {services.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 60, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05, y: -8 }}
              className="bg-white/5 p-6 rounded-2xl border border-gray-800 backdrop-blur-md shadow-lg"
            >
              <h3 className="text-xl font-semibold text-cyan-400">
                {item.title}
              </h3>

              <p className="mt-3 text-gray-300">
                {item.desc}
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
          Need a Custom Solution?
        </h2>

        <p className="mt-4 text-lg">
          Let’s build something powerful for your business.
        </p>

        <button className="mt-6 bg-black text-white px-8 py-3 rounded-full hover:scale-110 transition">
          Contact Us
        </button>
      </motion.section>

      {/* FOOTER */}
      <footer className="bg-black text-center py-6 text-gray-400 border-t border-gray-800">
        © 2026 MyBrand. All rights reserved.
      </footer>

    </div>
  );
}