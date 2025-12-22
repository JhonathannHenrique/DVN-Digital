import React from "react";

const MadeByHumans = () => {
  return (
    <section id="made-by-humans" className="w-full bg-white py-0 mb-0">
      <div className="section-container opacity-0 animate-on-scroll pb-0">
        
        {/* O card principal precisa ser 'relative' para que a logo 'absolute' se posicione em relação a ele */}
        <div className="w-full rounded-t-2xl sm:rounded-t-3xl overflow-hidden relative mt-6 sm:mt-8">
          <div 
            className="
              bg-no-repeat bg-cover bg-center 
              p-4 sm:p-6 md:p-10 
              min-h-[220px] sm:min-h-[300px] md:min-h-[380px] 
              flex flex-col justify-between
              transition-all duration-300
            " 
            style={{
              backgroundImage: "url('/background-section3.png')"
            }}
          >
            <div className="flex items-center">
              <img 
                src="/DVN-semFundo.png" 
                className="
                  h-12 xs:h-14 sm:h-16 md:h-20 lg:h-24 
                  w-auto 
                  relative
                  top-0 left-0
                  max-w-[120px] sm:max-w-[160px] lg:max-w-[200px]
                " 
                alt="DVN Logo"
              />
              <span className="text-white text-lg sm:text-xl font-medium ml-2 sm:ml-4">
                {/* Você pode colocar aqui o texto ao lado da logo */}
              </span>
            </div>
            
            <div 
              className="
                overflow-hidden
                mt-8 sm:mt-10 md:mt-12
                flex justify-center
                w-full
              "
              style={{
                maxHeight: "7.5em" // cerca de 120px, responsivo via heading font size
              }}
            >
              <h2 
                className="
                  font-playfair text-white italic font-thin text-center
                  text-3xl xs:text-4xl sm:text-5xl md:text-6xl lg:text-7xl
                  px-2 sm:px-0
                  leading-tight
                "
                style={{
                  marginBottom: "-1em", // melhor responsividade, sem uso fixo de px
                  paddingBottom: "2em"
                }}
              >
                Venha para a era Digital
              </h2>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MadeByHumans;