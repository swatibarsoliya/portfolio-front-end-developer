export default function Navbar() {
  return (
    <nav className="flex justify-between items-center p-6 bg-white shadow-md fixed w-full z-10">
      <h1 className="text-2xl font-bold">Swati Barsoliya</h1>
      <ul className="flex space-x-6">
        <li><a href="/">Home</a></li>
        <li><a href="/about">About</a></li>
        <li><a href="/projects">Projects</a></li>
        <li><a href="/contact">Contact</a></li>
      </ul>
    </nav>
  );
}
