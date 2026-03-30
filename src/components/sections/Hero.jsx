export default function Hero() {
  return (
    <section id="hero" className="flex flex-col justify-center items-center text-center min-h-screen">
      
      <h1 className="text-5xl md:text-6xl font-bold mb-4">
        Andrey Nasonov
      </h1>

      <h2 className="text-xl text-gray-400 mb-6">
        Frontend Developer | IT Support
      </h2>

      <p className="max-w-xl text-gray-300 mb-8">
        I build modern, scalable web applications focused on performance and real-world solutions.
      </p>

      <div className="flex gap-4">
        <button className="bg-blue-600 px-6 py-3 rounded-xl hover:bg-blue-500 transition">
          View Projects
        </button>

        <button className="border border-gray-600 px-6 py-3 rounded-xl hover:bg-gray-800 transition">
          Contact Me
        </button>
      </div>

    </section>
  );
}