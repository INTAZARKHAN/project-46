export default function PortfolioPage() {
  const projects = [
    { name: "Corporate Dashboard", tag: "Web", desc: "Analytics with real-time insights." },
    { name: "E-Commerce Suite", tag: "Cloud", desc: "Robust scalable shopping solution." },
    { name: "Mobile App", tag: "App", desc: "Performance-driven mobile-first design." },
  ];

  return (
    <section>
      <h2 className="text-2xl font-bold mb-6">Portfolio</h2>
      <div className="grid md:grid-cols-3 gap-6">
        {projects.map((p, i) => (
          <div
            key={i}
            className="p-4 border rounded-lg bg-white shadow hover:shadow-lg transition"
          >
            <div className="h-32 bg-gray-200 rounded flex items-center justify-center mb-3 text-gray-500">
              Project Image
            </div>
            <span className="text-xs bg-blue-100 text-blue-600 px-2 py-1 rounded">
              {p.tag}
            </span>
            <h3 className="text-lg font-semibold mt-2">{p.name}</h3>
            <p className="text-gray-600">{p.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
