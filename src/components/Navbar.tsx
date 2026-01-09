import React, { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  // Função que lida com o scroll e fecha o menu
  const closeMenuAndScroll = (targetId = '') => {
    setIsMenuOpen(false);
    document.body.style.overflow = 'unset';
    
    if (targetId) {
      const element = document.querySelector(targetId);
      if (element) {
        // Calcula um offset se a navbar for fixa (ajuste o valor conforme necessário)
        const offset = 80; 
        const bodyRect = document.body.getBoundingClientRect().top;
        const elementRect = element.getBoundingClientRect().top;
        const elementPosition = elementRect - bodyRect;
        const offsetPosition = elementPosition - offset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Mapeamento dos links para facilitar a manutenção
  const navLinks = [
    { name: "Home", target: "" },
    { name: "Planos", target: "#pricing" },
    { name: "Contato", target: "#newsletter" },
  ];

  return (
    <header
      className={cn(
        "fixed left-0 right-0 z-[100] transition-all duration-700 ease-in-out flex justify-center px-4",
        isScrolled ? "top-6" : "top-0"
      )}
    >
      <div 
        style={{
          backdropFilter: isScrolled ? "blur(30px) saturate(180%) brightness(1.1)" : "none",
          WebkitBackdropFilter: isScrolled ? "blur(30px) saturate(180%) brightness(1.1)" : "none",
        }}
        className={cn(
          "transition-all duration-700 ease-in-out flex items-center justify-between relative",
          isScrolled 
            ? "w-full max-w-6xl bg-white/70 border border-white/40 shadow-[0_20px_50px_rgba(0,0,0,0.1)] rounded-[40px] py-4 px-10" 
            : "w-full container bg-transparent py-8 px-6 border-transparent"
        )}
      >
        {/* Logo */}
        <a
          href="#"
          className="flex items-center z-[101]"
          onClick={(e) => {
            e.preventDefault();
            closeMenuAndScroll();
          }}
        >
          <img
            src="./favicon.ico"
            alt="DVN Logo"
            className={cn(
              "transition-all duration-500 hover:scale-110",
              isScrolled ? "h-11" : "h-14 sm:h-16 md:h-20"
            )}
          />
        </a>

        {/* LINKS DESKTOP - CORRIGIDOS AQUI */}
        <nav className="hidden md:flex items-center space-x-12">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.target || "#"}
              className="text-lg font-bold text-gray-900 transition-all duration-300 hover:text-[#FE5C02]"
              onClick={(e) => {
                e.preventDefault(); // Impede o salto brusco do navegador
                closeMenuAndScroll(link.target);
              }}
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Botão Mobile */}
        <button
          className="md:hidden p-2 text-gray-900 focus:outline-none z-[101]"
          onClick={toggleMenu}
        >
          {isMenuOpen ? <X size={36} /> : <Menu size={36} />}
        </button>

        {/* Menu Mobile */}
        <div className={cn(
          "absolute top-[110%] right-0 w-full max-w-[300px] transition-all duration-500 origin-top-right z-[100]",
          isMenuOpen ? "opacity-100 scale-100 translate-y-0" : "opacity-0 scale-95 -translate-y-4 pointer-events-none"
        )}>
          <nav className="flex flex-col bg-white/95 backdrop-blur-2xl rounded-[32px] shadow-[0_20px_60px_rgba(0,0,0,0.2)] border border-white overflow-hidden">
            {navLinks.map((link) => (
              <a 
                key={link.name + "-mobile"}
                href={link.target || "#"}
                className="px-8 py-6 text-xl font-bold text-gray-900 hover:bg-gray-50 border-t first:border-t-0 border-gray-100 transition-colors"
                onClick={(e) => {
                  e.preventDefault();
                  closeMenuAndScroll(link.target);
                }}
              >
                {link.name}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Navbar;