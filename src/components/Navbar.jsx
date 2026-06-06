function Navbar() {
  return (
    <nav className="fixed top-0 w-full bg-black/80 backdrop-blur-md text-white z-50">
      <div className="max-w-6xl mx-auto flex justify-between items-center p-4">

        <h1 className="text-2xl font-bold text-cyan-400">
          Vyom
        </h1>

        <ul className="flex gap-6 text-sm md:text-base">
          <li>
            <a href="#about" className="hover:text-cyan-400">
              About
            </a>
          </li>

          <li>
            <a href="#skills" className="hover:text-cyan-400">
              Skills
            </a>
          </li>

          <li>
            <a href="#projects" className="hover:text-cyan-400">
              Projects
            </a>
          </li>

          <li>
            <a href="#certifications" className="hover:text-cyan-400">
              Certifications
            </a>
          </li>

          <li>
            <a href="#achievements" className="hover:text-cyan-400">
              Achievements
            </a>
          </li>

          <li>
            <a href="#education" className="hover:text-cyan-400">
              Education
            </a>
          </li>

          <li>
            <a href="#contact" className="hover:text-cyan-400">
              Contact
            </a>
          </li>
        </ul>

      </div>
    </nav>
  );
}

export default Navbar;