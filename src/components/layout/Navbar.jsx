export default function Navbar() {
  return (
    <nav className="fixed w-full bg-gray-900/80 backdrop-blur-md z-50 px-6 py-4 flex justify-between">
      <h1 className="font-bold">Andrey</h1>

      <div className="flex gap-4 text-sm">
        <a href="#about">About</a>
        <a href="#projects">Projects</a>
        <a href="#contact">Contact</a>
      </div>
    </nav>
  );
}