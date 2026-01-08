
import { useState } from "react"
import { Menu, X } from "lucide-react"

function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  const desktopNavItem =
    "cursor-pointer transition-all duration-300 ease-out hover:text-gray-500 hover:-translate-y-[1px] active:scale-95"

  const mobileNavItem =
    "w-full text-center py-3 cursor-pointer transition-all duration-300 ease-out hover:bg-gray-100 hover:tracking-wide active:scale-95"

  return (
    <header className="fixed top-0 left-0 w-full bg-white z-50 border-b">
      {/* NAVBAR */}
      <nav className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        
        {/* LOGO */}
        <div className="text-xl font-bold tracking-wide">NIKE</div>

        {/* DESKTOP MENU */}
        <ul className="hidden md:flex items-center gap-8 text-sm font-medium">
          {["Home", "Men", "Women", "Kids"].map((item) => (
            <li key={item} className={desktopNavItem}>
              {item}
            </li>
          ))}
        </ul>

        {/* RIGHT SECTION */}
        <div className="flex items-center gap-4">
          {/* Desktop only */}
          <span className={`hidden md:block ${desktopNavItem}`}>Search</span>
          <span className={`hidden md:block ${desktopNavItem}`}>Cart</span>

          {/* Mobile Toggle */}
          <button
            className="md:hidden"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </nav>

      {/* MOBILE DROPDOWN */}
      <div
        className={`
          md:hidden
          absolute top-full left-0 w-full
          bg-white/10 backdrop-blur-lg
          border-t
          transition-all duration-300 ease-out
          ${isOpen
            ? "opacity-100 translate-y-0"
            : "opacity-0 -translate-y-4 pointer-events-none"}
        `}
      >
        <ul className="flex flex-col items-center py-6 text-base font-medium">
          {["Home", "Men", "Women", "Kids", "Search", "Cart"].map((item) => (
            <li
              key={item}
              onClick={() => setIsOpen(false)}
              className={mobileNavItem}
            >
              {item}
            </li>
          ))}
        </ul>
      </div>
    </header>
  )
}

export default Navbar
