function Education() {
  return (
    <section
      id="education"
      className="bg-black text-white py-20 px-6"
    >
      <div className="max-w-5xl mx-auto">

        <h2 className="text-4xl font-bold text-cyan-400 mb-10">
          Education
        </h2>

        <div className="space-y-6">

          {/* B.Tech */}
          <div className="bg-gray-900 p-8 rounded-xl border border-gray-700 hover:border-cyan-400 transition">
            <h3 className="text-2xl font-bold">
              Bachelor of Technology (Computer Science)
            </h3>

            <p className="text-cyan-400 mt-2">
              Technocrats Institute of Technology (Excellence), Bhopal
            </p>

            <p className="text-gray-300 mt-2">
              2023 - 2027
            </p>

            <p className="text-gray-300 mt-2">
              CGPA: 7.84
            </p>
          </div>

          {/* Class 12 */}
          <div className="bg-gray-900 p-8 rounded-xl border border-gray-700 hover:border-cyan-400 transition">
            <h3 className="text-2xl font-bold">
              Senior Secondary (Class XII)
            </h3>

            <p className="text-cyan-400 mt-2">
              S.K.P. Vidya Vihar, Bhagalpur, Bihar
            </p>

            <p className="text-gray-300 mt-2">
              2020 - 2022
            </p>

            <p className="text-gray-300 mt-2">
              Percentage: 71.6%
            </p>
          </div>

          {/* Class 10 */}
          <div className="bg-gray-900 p-8 rounded-xl border border-gray-700 hover:border-cyan-400 transition">
            <h3 className="text-2xl font-bold">
              Secondary (Class X)
            </h3>

            <p className="text-cyan-400 mt-2">
              Saint Teresa's School, Bhagalpur, Bihar
            </p>

            <p className="text-gray-300 mt-2">
              2019 - 2020
            </p>

            <p className="text-gray-300 mt-2">
              Percentage: 84.8%
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}

export default Education;