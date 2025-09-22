export default function ServicesPage() {
  const services = [
    { title: "Web Development", desc: "Enterprise-ready websites tailored for scalability." },
    { title: "Cloud Solutions", desc: "Secure and future-proof cloud architectures." },
    { title: "Digital Consultancy", desc: "Guidance for long-term digital transformation." },
    { title: "AI Integration", desc: "Harnessing machine learning for smarter business." },
  ];

  return (
    <section>
      <h2 className="text-2xl font-bold mb-6">Our Services</h2>
      <div className="grid md:grid-cols-2 gap-6">
        {services.map((s, i) => (
          <div
            key={i}
            className="p-6 border rounded-lg shadow hover:shadow-xl bg-white transition"
          >
            <h3 className="text-xl font-semibold text-blue-600 mb-2">{s.title}</h3>
            <p className="text-gray-600">{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
