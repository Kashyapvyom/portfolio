function Certifications() {
  const certifications = [
    "SAP Certified Backend Developer - ABAP Cloud",
    "Microsoft Azure Fundamentals (AZ-900)",
    "NPTEL Programming in Java (Gold + Elite)",
    "ServiceNow CIS-DF (CMDB & CSDM)"
  ];

  return (
    <section
      id="certifications"
      className="bg-black text-white py-20 px-6"
    >
      <div className="max-w-6xl mx-auto">

        <h2 className="text-4xl font-bold text-cyan-400 mb-10">
          Certifications
        </h2>

        <div className="grid md:grid-cols-2 gap-6">

          {certifications.map((cert, index) => (
            <div
              key={index}
              className="bg-gray-900 p-6 rounded-xl border border-gray-700 hover:border-cyan-400 transition"
            >
              <h3 className="text-lg font-semibold">
                {cert}
              </h3>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Certifications;