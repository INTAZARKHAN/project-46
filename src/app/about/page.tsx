export default function AboutPage() {
  const timeline = [
    { year: "2018", event: "Started journey in digital solutions" },
    { year: "2020", event: "Worked with mid-scale companies globally" },
    { year: "2023", event: "Launched enterprise-grade projects" },
    { year: "2025", event: "Expanding into AI-powered platforms" },
  ];

  return (
    <section className="space-y-10">
      <div>
        <h2 className="text-2xl font-bold mb-4">About Me</h2>
        <p className="text-gray-700 mb-6">
          I’m a developer focused on delivering robust and innovative digital
          ecosystems. My mission is to empower businesses with technology that
          inspires trust and delivers results.
        </p>
      </div>

      {/* Values */}
      <div className="grid md:grid-cols-2 gap-6">
        <div className="p-4 border rounded bg-white">
          <h3 className="font-semibold mb-2">Vision</h3>
          <p className="text-gray-600">
            Build globally recognized digital products that combine creativity
            and functionality.
          </p>
        </div>
        <div className="p-4 border rounded bg-white">
          <h3 className="font-semibold mb-2">Values</h3>
          <p className="text-gray-600">
            Integrity, Innovation, and Impact — the foundation of my craft.
          </p>
        </div>
      </div>

      {/* Timeline */}
      <div>
        <h3 className="text-xl font-semibold mb-4">Journey</h3>
        <ul className="space-y-3">
          {timeline.map((t, i) => (
            <li key={i} className="flex gap-4 items-center">
              <span className="text-blue-500 font-bold">{t.year}</span>
              <span className="text-gray-700">{t.event}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
