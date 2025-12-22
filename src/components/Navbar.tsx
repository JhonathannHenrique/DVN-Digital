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
    document.body.style.overflow = !isMenuOpen ? 'hidden' : '';
  };

  const closeMenuAndScroll = (targetId: string = '') => {
    setIsMenuOpen(false);
    document.body.style.overflow = '';
    
    if (targetId) {
      document.querySelector(targetId)?.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        "py-3 sm:py-4", 
        isScrolled
          ? "bg-white/80 backdrop-blur-md shadow-sm"
          : "bg-transparent"
      )}
    >
      <div className="container flex items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#"
          className="flex items-center space-x-2"
          onClick={(e) => {
            e.preventDefault();
            closeMenuAndScroll();
          }}
          aria-label="DVN"
        >
          <img
            src="./favicon.ico"
            alt="DVN Logo"
            className="h-10 sm:h-12 md:h-16"
          />
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex space-x-8">
          {/* As strings aqui estão corretas: "Home", "Planos", "Contato" */}
          <a href="#" className="nav-link" onClick={(e) => { e.preventDefault(); closeMenuAndScroll(); }}>
            Home
          </a>
          <a href="#pricing" className="nav-link">Planos</a>
          <a href="#newsletter" className="nav-link">Contato</a>
        </nav>

        {/* Mobile menu button */}
        <button
          className="md:hidden text-gray-700 p-3 -mr-3 focus:outline-none"
          onClick={toggleMenu}
          aria-label={isMenuOpen ? "Fechar menu" : "Abrir menu"}
        >
          {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      <div className={cn(
        "fixed inset-0 z-40 bg-white flex flex-col pt-24 px-6 md:hidden transition-all duration-300 ease-in-out",
        isMenuOpen ? "opacity-100 translate-x-0" : "opacity-0 translate-x-full pointer-events-none"
      )}>
        <nav className="flex flex-col space-y-8 items-center text-center">
          {/* As strings aqui também estão corretas */}
          <a
            href="#"
            className="text-2xl font-medium w-full py-3"
            onClick={(e) => { e.preventDefault(); closeMenuAndScroll(); }}
          >
            Home
          </a>
          <a
            href="#pricing"
            className="text-2xl font-medium w-full py-3"
            onClick={() => closeMenuAndScroll('#pricing')}
          >
            Planos
          </a>
          <a
            href="#newsletter"
            className="text-2xl font-medium w-full py-3"
            onClick={() => closeMenuAndScroll('#newsletter')}
          >
            Contato
          </a>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;