export default function Projects() {
  const projects = [
    {
      name: "Portfolio Website",
      description: "Modern portfolio with automation system",
    },
    {
      name: "Marvel Website",
      description: "Movie UI with dynamic modals",
    }
  ];

  return (
    <section id="projects">
      <h2 className="text-3xl font-bold mb-10">Projects</h2>

      <div className="grid md:grid-cols-2 gap-6">
        {projects.map((p, i) => (
          <div key={i} className="bg-gray-800 p-6 rounded-xl hover:scale-105 transition">
            <h3 className="text-xl font-bold mb-2">{p.name}</h3>
            <p className="text-gray-400">{p.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}