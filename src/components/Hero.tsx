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
      if (imageRef.current) imageRef.current.style.transform = '';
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
      className="relative w-full min-h-screen flex items-center justify-center bg-cover bg-center pt-32 pb-16 lg:pt-0 lg:pb-0"
      style={{ backgroundImage: 'url("/Header-background.webp")' }}
    >
      <div className="container px-6 sm:px-10 lg:px-8 mx-auto relative z-10">
        <div className="flex flex-col lg:grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          
          <div className="w-full max-w-[450px] sm:max-w-[550px] lg:max-w-none mx-auto order-1 lg:order-2" ref={containerRef}>
            {lottieData ? (
              <div className="w-full h-auto scale-125 sm:scale-110 lg:scale-100">
                <LottieAnimation animationPath={lottieData} />
              </div>
            ) : (
              <div
                ref={imageRef}
                className="transition-transform duration-300 ease-out"
                style={{ transformStyle: 'preserve-3d' }}
              >
                <img
                  src="/bannerDVN-novo.png"
                  alt="Painel de agendamento"
                  className="w-full h-auto rounded-3xl shadow-2xl"
                />
              </div>
            )}
          </div>

          <div className="flex flex-col items-center lg:items-start text-center lg:text-left order-2 lg:order-1">
            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-6xl font-extrabold leading-[1.1] text-gray-900 tracking-tight">
              Gestão <span style={{ color: '#FE5C02' }}>Simplificada</span>
            </h1>

            <p className="mt-8 text-xl sm:text-2xl lg:text-lg text-gray-700 font-medium max-w-lg">
              Acompanhe seus agendamentos, horários de pico e a performance em um painel fácil e prático de usar.
            </p>

            <div className="mt-10 w-full sm:w-auto">
              <style dangerouslySetInnerHTML={{ __html: `
                .btn-depth {
                  background-color: #FE5C02;
                  border-radius: 999px;
                  padding: 22px 48px;
                  box-shadow: 0 8px 0 #C44600, 0 15px 30px rgba(254, 92, 2, 0.4);
                  transition: all 0.2s ease;
                  position: relative;
                  top: 0;
                }
                .btn-depth:hover {
                  top: -2px;
                  box-shadow: 0 10px 0 #C44600, 0 20px 35px rgba(254, 92, 2, 0.5);
                }
                .btn-depth:active {
                  top: 6px;
                  box-shadow: 0 2px 0 #C44600, 0 5px 10px rgba(254, 92, 2, 0.3);
                }
              `}} />
              <a
                href="#pricing"
                className="btn-depth inline-flex items-center justify-center group text-white font-bold text-xl lg:text-base w-full sm:w-auto"
              >
                Conheça os Planos
                <ArrowRight className="ml-3 w-7 h-7 lg:w-5 lg:h-5 transition-transform group-hover:translate-x-2" />
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;