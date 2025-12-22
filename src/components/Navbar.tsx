import React, { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenuAndScroll = (targetId: string = '') => {
    setIsMenuOpen(false);
    document.body.style.overflow = 'unset';
    
    if (targetId) {
      const element = document.querySelector(targetId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-[100] transition-all duration-300",
        isScrolled ? "bg-white/95 backdrop-blur-md shadow-md py-4" : "bg-transparent py-6"
      )}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative flex items-center justify-between">
        <a
          href="#"
          className="md:flex items-center max-md:absolute max-md:left-1/2 max-md:-translate-x-1/2 z-[101]"
          onClick={(e) => {
            e.preventDefault();
            closeMenuAndScroll();
          }}
        >
          <img
            src="./favicon.ico"
            alt="DVN Logo"
            className="h-12 sm:h-14 md:h-16 w-auto transition-transform hover:scale-105"
          />
        </a>

        <nav className="hidden md:flex items-center space-x-10 ml-auto">
          <a href="#" className="text-lg font-semibold text-gray-800 hover:text-[#FE5C02] transition-colors" onClick={(e) => { e.preventDefault(); closeMenuAndScroll(); }}>Home</a>
          <a href="#pricing" className="text-lg font-semibold text-gray-800 hover:text-[#FE5C02] transition-colors">Planos</a>
          <a href="#newsletter" className="text-lg font-semibold text-gray-800 hover:text-[#FE5C02] transition-colors">Contato</a>
        </nav>

        <button
          className="md:hidden p-2 text-gray-900 focus:outline-none ml-auto z-[101]"
          onClick={toggleMenu}
        >
          {isMenuOpen ? <X size={36} /> : <Menu size={36} />}
        </button>

        <div className={cn(
          "absolute top-[70px] right-4 w-64 bg-white rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.15)] border border-gray-100 py-3 md:hidden transition-all duration-300 origin-top-right z-[100]",
          isMenuOpen ? "opacity-100 scale-100 translate-y-0" : "opacity-0 scale-95 -translate-y-4 pointer-events-none"
        )}>
          <nav className="flex flex-col">
            <a
              href="#"
              className="px-6 py-4 text-xl font-bold text-gray-900 active:bg-gray-50 flex items-center"
              onClick={(e) => { e.preventDefault(); closeMenuAndScroll(); }}
            >
              Home
            </a>
            <a
              href="#pricing"
              className="px-6 py-4 text-xl font-bold text-gray-900 active:bg-gray-50 border-t border-gray-50 flex items-center"
              onClick={() => closeMenuAndScroll('#pricing')}
            >
              Planos
            </a>
            <a
              href="#newsletter"
              className="px-6 py-4 text-xl font-bold text-gray-900 active:bg-gray-50 border-t border-gray-50 flex items-center"
              onClick={() => closeMenuAndScroll('#newsletter')}
            >
              Contato
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Navbar;