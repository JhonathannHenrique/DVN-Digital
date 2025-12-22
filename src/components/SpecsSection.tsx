import React from "react";

const SpecsSection = () => {
  return (
    <section className="w-full py-6 sm:py-10 bg-white" id="specifications">
      <div className="container px-4 sm:px-6 lg:px-8 mx-auto flex flex-col items-center">
                <div className="flex items-center gap-4 mb-8 sm:mb-16 w-full max-w-5xl">
          <div className="flex items-center gap-4">
          </div>
          <div className="flex-1 h-[1px] bg-gray-300"></div>
        </div>
        <div className="max-w-5xl">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-display leading-tight mb-8 sm:mb-12 text-center">
            <span className="block bg-clip-text text-transparent bg-[url('/text-mask-image.jpg')] bg-cover bg-center">
              E se gerenciar seus horários fosse simples, automático e inteligente?
              A DVN transforma a maneira como você organiza seu tempo
              eliminando o caos e trazendo clareza, foco e performance.
            </span>
          </h2>
        </div>
      </div>
    </section>
  );
};

export default SpecsSection;