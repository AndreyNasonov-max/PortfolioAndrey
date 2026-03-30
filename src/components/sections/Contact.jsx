export default function Contact() {
  return (
    <section id="contact" className="text-center">
      <h2 className="text-3xl font-bold mb-6">Contact</h2>

      <p className="text-gray-400 mb-6">
        Feel free to reach out for opportunities or collaborations.
      </p>

      <a
        href="mailto:andrey.nasonov@davinci.edu.ar"
        className="bg-blue-600 px-6 py-3 rounded-xl hover:bg-blue-500 transition"
      >
        Send Email
      </a>
    </section>
  );
}