import { FaGithub, FaLinkedin, FaEnvelope, FaPhone } from "react-icons/fa";

function Contact() {
  return (
    <section
      id="contact"
      className="bg-gray-950 text-white py-20 px-6"
    >
      <div className="max-w-5xl mx-auto text-center">

        <h2 className="text-4xl font-bold text-cyan-400 mb-6">
          Contact Me
        </h2>

        <p className="text-gray-400 mb-10">
          Feel free to connect with me for opportunities,
          collaborations, or technical discussions.
        </p>

        <div className="flex flex-col gap-6 items-center">

          <a
            href="mailto:vyombhole22@gmail.com"
            className="flex items-center gap-3 text-lg hover:text-cyan-400"
          >
            <FaEnvelope />
            <span>vyombhole22@gmail.com</span>
          </a>

          <div className="flex items-center gap-3 text-lg">
            <FaPhone />
            <span>+91 8105347184</span>
          </div>

          <a
            href="https://www.linkedin.com/in/vyom-kashyap-5a1781298"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-3 text-lg hover:text-cyan-400"
          >
            <FaLinkedin />
            <span>LinkedIn</span>
          </a>

          <a
            href="https://github.com/Kashyapvyom"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-3 text-lg hover:text-cyan-400"
          >
            <FaGithub />
            <span>GitHub</span>
          </a>

        </div>

      </div>
    </section>
  );
}

export default Contact;