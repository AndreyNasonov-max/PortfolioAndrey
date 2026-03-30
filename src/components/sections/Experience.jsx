export default function Experience() {
  const jobs = [
    {
      company: "Freelance",
      role: "Frontend Developer",
      period: "2024 - Present"
    },
    {
      company: "PwC",
      role: "Cybersecurity",
      period: "2022 - 2023"
    },
    {
      company: "Freelance",
      role: "IT Support",
      period: "2021 - 2022"
    }
  ];

  return (
    <section id="experience">
      <h2 className="text-3xl font-bold mb-10">Experience</h2>

      <div className="space-y-6">
        {jobs.map((job, index) => (
          <div key={index} className="border-l-2 border-blue-500 pl-4">
            <h3 className="text-xl font-semibold">{job.role}</h3>
            <p className="text-gray-400">{job.company}</p>
            <span className="text-sm text-gray-500">{job.period}</span>
          </div>
        ))}
      </div>
    </section>
  );
}