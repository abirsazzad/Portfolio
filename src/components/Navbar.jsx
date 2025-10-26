import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const links = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Projects", href: "#projects" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <nav className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg shadow sticky top-0 z-50">
      <div className="max-w-6xl mx-auto flex justify-between items-center p-4">
        <h1 className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">
          Sazzad<span className="text-gray-700 dark:text-gray-300">.Dev</span>
        </h1>

        <button
          className="md:hidden text-2xl"
          onClick={() => setOpen(!open)}
        >
          ☰
        </button>

        <ul
          className={`${
            open ? "block" : "hidden"
          } md:flex md:space-x-6 text-gray-700 dark:text-gray-200 font-medium`}
        >
          {links.map((link) => (
            <li key={link.name}>
              <a
                href={link.href}
                className="block py-2 hover:text-indigo-500 transition-colors"
                onClick={() => setOpen(false)}
              >
                {link.name}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
