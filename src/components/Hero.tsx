import React, { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { ArrowRight } from "lucide-react";
import LottieAnimation from "./LottieAnimation";

const Hero = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const [lottieData, setLottieData] = useState<any>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    fetch('/loop-header.lottie')
      .then(response => response.json())
      .then(data => setLottieData(data))
      .catch(error => console.error("Error loading Lottie animation:", error));
  }, []);

  useEffect(() => {
    if (isMobile) {
      if (imageRef.current) {
        imageRef.current.style.transform = '';
      }
      return;
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current || !imageRef.current) return;

      const { left, top, width, height } = containerRef.current.getBoundingClientRect();
      const x = (e.clientX - left) / width - 0.5;
      const y = (e.clientY - top) / height - 0.5;

      imageRef.current.style.transform = `perspective(1000px) rotateY(${x * 15}deg) rotateX(${-y * 15}deg) scale3d(1.05, 1.05, 1.05)`;
    };

    const handleMouseLeave = () => {
      if (!imageRef.current) return;
      imageRef.current.style.transform = `perspective(1000px) rotateY(0deg) rotateX(0deg) scale3d(1, 1, 1)`;
    };

    const container = containerRef.current;
    if (container) {
      container.addEventListener("mousemove", handleMouseMove);
      container.addEventListener("mouseleave", handleMouseLeave);
    }

    return () => {
      if (container) {
        container.removeEventListener("mousemove", handleMouseMove);
        container.removeEventListener("mouseleave", handleMouseLeave);
      }
    };
  }, [isMobile]);

  return (
    <section
      id="hero"
      className="relative w-full min-h-screen pt-32 pb-16 md:pt-40 lg:flex lg:items-center lg:pt-0 lg:pb-0 bg-cover bg-center"
      style={{ backgroundImage: 'url("/Header-background.webp")' }}
    >
      <div className="container px-4 sm:px-6 lg:px-8 mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">

          <div className="text-center lg:text-left flex flex-col items-center lg:items-start">
            <h1
              // Para responsividade global: use tamanhos de fonte, containers e espaçamentos responsivos em todos componentes principais; utilize breakpoints do Tailwind e unidades relativas, evitando valores fixos sempre que possível; certifique-se que paddings, margins e grids se adaptam em sm, md, lg e xl; use max-w-screen, gap responsivo e ajuste layouts com grid/flex responsibly; teste em dispositivos reais e simulados.
              className="text-4xl sm:text-5xl md:text-6xl font-bold leading-tight text-gray-900 mt-16 sm:mt-20 md:mt-24 lg:mt-0"
            >
              Gestão Simplificada
            </h1>

            <p className="mt-4 max-w-md text-lg text-gray-700">
              Acompanhe seus agendamentos, horários de pico e a performance em um painel fácil e prático de usar.
            </p>

            <a
              href="#pricing"
              className="mt-8 inline-flex items-center justify-center group text-center text-white font-semibold"
              style={{
                backgroundColor: '#FE5C02',
                borderRadius: '999px',
                padding: '16px 32px',
                boxShadow: '0 4px 15px rgba(254, 92, 2, 0.4)',
                transition: 'transform 0.3s ease',
              }}
            >
              Conheça os Planos
              <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
            </a>
          </div>

          <div className="relative w-full" ref={containerRef}>
            {lottieData ? (
              <LottieAnimation animationPath={lottieData} />
            ) : (
              <div
                ref={imageRef}
                className="transition-transform duration-300 ease-out"
                style={{ transformStyle: 'preserve-3d' }}
              >
                <img
                  src="/bannerDVN-novo.png"
                  alt="Painel de agendamento em múltiplos dispositivos"
                  // --- MUDANÇA AQUI ---
                  // mt-48 apenas no mobile, resetado para mt-0 no desktop (lg:)
                  className="w-full h-auto rounded-2xl shadow-2xl mt-48 lg:mt-0"
                />

              </div>
            )}
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;