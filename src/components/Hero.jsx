import profileImage from "../assets/vyom.jpeg";
import { motion } from "framer-motion";

function Hero() {
  return (
    <section className="min-h-screen bg-black text-white flex items-center px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">

        {/* Left Side */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-5xl md:text-7xl font-bold">
            Hi, I'm{" "}
            <span className="text-cyan-400">
              Vyom Kashyap
            </span>
          </h1>

          <h2 className="text-xl md:text-3xl mt-4 text-gray-300">
            Aspiring Software Developer | SAP Certified Developer
          </h2>

          <p className="max-w-xl mt-6 text-gray-400 leading-8">
            Passionate Computer Science undergraduate
            specializing in Full Stack Development,
            Artificial Intelligence, and Enterprise
            Applications. I enjoy building innovative
            software solutions using Java, Spring Boot,
            React, Cloud Technologies, and AI.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="bg-cyan-500 px-6 py-3 rounded-lg font-semibold hover:bg-cyan-600 transition"
            >
              View Projects
            </a>

            <a
              href="/resume.pdf"
              download
              className="border border-cyan-400 px-6 py-3 rounded-lg hover:bg-cyan-400 hover:text-black transition"
            >
              Download Resume
            </a>
          </div>
        </motion.div>

        {/* Right Side */}
        <motion.div
          className="flex justify-center"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <img
            src={profileImage}
            alt="Vyom Kashyap"
            className="w-72 h-72 md:w-96 md:h-96 object-cover rounded-full border-4 border-cyan-400 shadow-2xl"
          />
        </motion.div>

      </div>
    </section>
  );
}

export default Hero;