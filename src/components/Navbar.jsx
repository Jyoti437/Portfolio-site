import { useState, useEffect } from "react";

const menuItems = [
  { label: "About", id: "about" },
  { label: "Services", id: "services" },
  { label: "Projects", id: "projects" },
  { label: "Skills", id: "skills" },
  { label: "Contact", id: "contact" },
];


const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [active, setActive] = useState("About");
  const [sticky, setSticky] = useState(false);

  // scroll pe sticky navbar
  useEffect(() => {
    const handleScroll = () => {
      setSticky(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`w-full py-5 transition-all duration-300 z-50
      ${sticky ? "fixed top-0 bg-white shadow-sm" : "absolute top-0 bg-transparent"}`}
    >
      <div className="container mx-auto px-8 flex items-center justify-between">

        {/* LOGO */}
        <div className="w-9 h-9 bg-purple-600 text-white rounded-full flex items-center justify-center font-bold">
          J
        </div>

        {/* DESKTOP MENU */}
        <ul className="hidden md:flex gap-10 text-gray-700 font-medium">
          {menuItems.map((item) => (
  <li
    key={item.id}
    onClick={() => setActive(item.label)}
    className={`relative cursor-pointer transition
    ${active === item.label ? "text-purple-600" : "hover:text-purple-600"}`}
  >
    <a href={`#${item.id}`}>
      {item.label}
    </a>

    {active === item.label && (
      <span className="absolute left-0 -bottom-1 w-full h-[2px] bg-purple-600"></span>
    )}
  </li>
))}

        </ul>

        {/* HAMBURGER ICON */}
        <div
          className="md:hidden w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center cursor-pointer"
          onClick={() => setIsOpen(!isOpen)}
        >
          <div className="space-y-1">
            <span className="block w-4 h-[2px] bg-gray-800"></span>
            <span className="block w-4 h-[2px] bg-gray-800"></span>
            <span className="block w-4 h-[2px] bg-gray-800"></span>
          </div>
        </div>
      </div>

      {/* MOBILE MENU */}
      {isOpen && (
        <div className="md:hidden bg-white shadow-md">
          <ul className="flex flex-col items-center gap-6 py-6">
            {menuItems.map((item) => (
  <li
    key={item.id}
    onClick={() => {
      setActive(item.label);
      setIsOpen(false);
    }}
    className={`cursor-pointer text-lg
    ${active === item.label ? "text-purple-600 font-medium" : "text-gray-700"}`}
  >
    <a href={`#${item.id}`}>
      {item.label}
    </a>
  </li>
))}

          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
