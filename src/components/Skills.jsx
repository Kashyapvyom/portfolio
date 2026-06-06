function Skills() {
  const skills = [
    "Java",
    "Spring Boot",
    "React",
    "MySQL",
    "SAP ABAP",
    "Azure",
    "Python",
    "Git",
    "GitHub",
    "FastAPI"
  ];

  return (
    <section
      id="skills"
      className="bg-black text-white py-20 px-6"
    >
      <div className="max-w-6xl mx-auto">

        <h2 className="text-4xl font-bold text-cyan-400 mb-10">
          Skills
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">

          {skills.map((skill, index) => (
            <div
              key={index}
              className="bg-gray-900 p-6 rounded-xl text-center border border-gray-700 hover:border-cyan-400 transition"
            >
              {skill}
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Skills;