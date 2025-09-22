export default function HomePage() {
  const highlights = [
    { title: "Global Standards", desc: "Solutions crafted with international best practices." },
    { title: "Innovation", desc: "Blending creativity with cutting-edge technology." },
    { title: "Reliability", desc: "Delivering systems that sustain and scale effortlessly." },
  ];

  return (
    <section className="space-y-12">
      {/* Hero Section */}
      <div className="grid md:grid-cols-2 gap-10 items-center text-center md:text-left">
        <div>
          <h1 className="text-4xl font-extrabold leading-snug">
            Hi, I’m <span className="text-blue-500">Intazar Khan</span>
          </h1>
          <p className="mt-4 text-gray-700 text-lg">
            I design and deliver enterprise-grade solutions that align with the
            ambitions of global organizations.
          </p>
          <div className="mt-6 flex gap-4 justify-center md:justify-start">
            <a
              href="/services"
              className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition"
            >
              Explore Services
            </a>
            <a
              href="/portfolio"
              className="border border-blue-500 text-blue-500 px-4 py-2 rounded hover:bg-blue-50 transition"
            >
              View Portfolio
            </a>
          </div>
        </div>

        <div className="flex justify-center">
          <img
            src="/khan.jpg"
            alt="Exercising"
            className="rounded-lg shadow-lg w-80 hover:scale-105 transition-transform duration-300"
          />
        </div>
      </div>

      {/* Highlights Section */}
      <div className="grid md:grid-cols-3 gap-6">
        {highlights.map((h, i) => (
          <div
            key={i}
            className="p-6 bg-white border rounded-lg shadow hover:shadow-lg transition"
          >
            <h3 className="text-xl font-semibold text-blue-600">{h.title}</h3>
            <p className="text-gray-600 mt-2">{h.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
