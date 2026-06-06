function Projects() {
  const projects = [
    {
      title: "RipplePay",
      description:
      <p className="mt-3 text-yellow-400 text-sm">
  🚧 Currently in Development
        "Offline digital payment system enabling secure peer-to-peer transactions without internet connectivity using mesh network communication.",
      tech: "Java, Spring Boot, React, MySQL"
      </p>
      
    },

    {
      title: "Nirikshak AI",
      description:
        "AI-powered online proctoring platform with real-time monitoring, anomaly detection, JWT authentication and WebSocket communication.",
      tech: "Spring Boot, FastAPI, PostgreSQL, OpenCV"
    },

    {
  title: "Campus Connect",
  description:
    "A centralized campus management and communication platform that connects students, faculty, and administrators. The system streamlines event updates, notices, academic information, and student interactions through a user-friendly interface.",
  tech: "TypeScript, CSS, REST APIs"
}

  ];

  return (
    <section
      id="projects"
      className="bg-gray-950 text-white py-20 px-6"
    >
      <div className="max-w-6xl mx-auto">

        <h2 className="text-4xl font-bold text-cyan-400 mb-10">
          Projects
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-black p-6 rounded-xl border border-gray-700 hover:border-cyan-400 transition"
            >
              <h3 className="text-2xl font-bold mb-4">
                {project.title}
              </h3>

              <p className="text-gray-400 mb-4">
                {project.description}
              </p>

              <p className="text-cyan-400 text-sm">
                {project.tech}
              </p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Projects;