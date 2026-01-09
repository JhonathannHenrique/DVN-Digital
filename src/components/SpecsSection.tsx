import React from "react";

const SpecsSection = () => {
  return (
    <section className="w-full py-6 sm:py-10 bg-white" id="specifications">
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes flowForward {
          0% { background-position: 0% 50%; }
          100% { background-position: 200% 50%; }
        }
        .animate-flow {
          /* background-size em 200% permite que o gradiente "corra" suavemente */
          background-size: 200% auto;
          animation: flowForward 5s linear infinite;
        }
      `}} />

      <div className="container px-4 sm:px-6 lg:px-8 mx-auto flex flex-col items-center">
        <div className="flex items-center gap-4 mb-8 sm:mb-16 w-full max-w-5xl">
          <div className="flex-1 h-[1px] bg-gray-300"></div>
        </div>
        
        <div className="max-w-5xl text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-display leading-[1.1] mb-8 sm:mb-12">
            <span 
              className="inline-block bg-clip-text text-transparent animate-flow"
              style={{
                backgroundImage: `linear-gradient(
                  to right, 
                  #312551 0%, 
                  #205EA7 25%, 
                  #FF5E00 50%, 
                  #FF8A00 75%,
                  #312551 100%
                )`,
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
              }}
            >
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