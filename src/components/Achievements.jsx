function Achievements() {
  const achievements = [
    "600+ Coding Problems Solved",
    "SAP Certified Backend Developer",
    "Built Multiple Full Stack Projects",
    "College Event Coordinator"
  ];

  return (
    <section
      id="achievements"
      className="bg-gray-950 text-white py-20 px-6"
    >
      <div className="max-w-6xl mx-auto">

        <h2 className="text-4xl font-bold text-cyan-400 mb-10">
          Achievements
        </h2>

        <div className="grid md:grid-cols-2 gap-6">

          {achievements.map((item, index) => (
            <div
              key={index}
              className="bg-black p-6 rounded-xl border border-gray-700 hover:border-cyan-400 transition"
            >
              <h3 className="text-xl font-semibold">
                {item}
              </h3>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Achievements;