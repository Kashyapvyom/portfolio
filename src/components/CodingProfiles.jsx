function CodingProfiles() {
  return (
    <section
      id="coding"
      className="bg-black text-white py-20 px-6"
    >
      <div className="max-w-5xl mx-auto">

        <h2 className="text-4xl font-bold text-cyan-400 mb-10">
          Coding Profiles
        </h2>

        <div className="grid md:grid-cols-3 gap-6">

          <a
            href="https://www.codechef.com/users/hearty_road_49"
            className="bg-gray-900 p-6 rounded-xl border border-gray-700 hover:border-cyan-400"
          >
            <h3 className="text-xl font-bold">CodeChef</h3>
            <p className="text-gray-400 mt-2">
              Competitive Programming
            </p>
          </a>

          <a
            href="https://www.geeksforgeeks.org/profile/vyombht78z?from=explore"
            className="bg-gray-900 p-6 rounded-xl border border-gray-700 hover:border-cyan-400"
          >
            <h3 className="text-xl font-bold">GeeksforGeeks</h3>
            <p className="text-gray-400 mt-2">
              DSA Practice
            </p>
          </a>

        </div>

      </div>
    </section>
  );
}

export default CodingProfiles;