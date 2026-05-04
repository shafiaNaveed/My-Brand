import { useState } from "react";
import { motion } from "framer-motion";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message sent successfully 🚀");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <div className="pt-20 text-white bg-black overflow-hidden">

      {/* HERO */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="text-center py-20 bg-gradient-to-br from-black via-gray-900 to-black"
      >
        <h1 className="text-5xl font-bold">
          Let’s <span className="text-cyan-400">Connect</span>
        </h1>
        <p className="mt-6 text-gray-300 max-w-2xl mx-auto">
          We’re always open to discussing new projects, ideas or opportunities.
        </p>
      </motion.section>

      {/* MAIN SECTION */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">

          {/* LEFT INFO CARDS */}
          <div className="space-y-6">

            {[
              { title: "📍 Location", value: "Your City, Pakistan" },
              { title: "📧 Email", value: "contact@mybrand.com" },
              { title: "📞 Phone", value: "+92 300 0000000" },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -40, scale: 0.9 }}
                whileInView={{ opacity: 1, x: 0, scale: 1 }}
                transition={{ duration: 0.6, delay: i * 0.2 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="bg-white/5 p-6 rounded-xl backdrop-blur-md border border-gray-800"
              >
                <h3 className="text-cyan-400 text-xl font-semibold">
                  {item.title}
                </h3>
                <p className="text-gray-300 mt-2">{item.value}</p>
              </motion.div>
            ))}

          </div>

          {/* FORM */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="bg-white/5 p-8 rounded-2xl backdrop-blur-lg border border-gray-800"
          >

            <h2 className="text-3xl font-bold mb-6">
              Send Message
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">

              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={form.name}
                onChange={handleChange}
                className="w-full p-3 rounded-lg bg-black/40 border border-gray-700 focus:border-cyan-400 outline-none transition"
                required
              />

              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={form.email}
                onChange={handleChange}
                className="w-full p-3 rounded-lg bg-black/40 border border-gray-700 focus:border-cyan-400 outline-none transition"
                required
              />

              <textarea
                name="message"
                placeholder="Write your message..."
                rows="5"
                value={form.message}
                onChange={handleChange}
                className="w-full p-3 rounded-lg bg-black/40 border border-gray-700 focus:border-cyan-400 outline-none transition"
                required
              ></textarea>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                type="submit"
                className="w-full bg-gradient-to-r from-cyan-400 to-blue-500 text-black py-3 rounded-full font-semibold"
              >
                Send Message
              </motion.button>

            </form>
          </motion.div>

        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-black text-center py-6 text-gray-400 border-t border-gray-800">
        © 2026 MyBrand. All rights reserved.
      </footer>

    </div>
  );
}