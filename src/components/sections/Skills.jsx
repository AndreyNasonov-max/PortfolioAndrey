export default function Skills() {
  const skills = ["JavaScript", "Node.js", "TypeScript", "React", "Linux"];

  return (
    <section id="skills">
      <h2 className="text-3xl font-bold mb-8">Skills</h2>

      <div className="flex flex-wrap gap-4">
        {skills.map((skill, i) => (
          <span key={i} className="bg-gray-800 px-4 py-2 rounded-lg">
            {skill}
          </span>
        ))}
      </div>
    </section>
  );
}