import React, { useState, useRef } from "react";
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import { ChevronLeft, ChevronRight } from "lucide-react";
import 'swiper/css';
import 'swiper/css/navigation';

const plans = [
  {
    level: "Basic",
    price: "R$ 99/mês",
    textColor: "text-amber-500",
    buttonGradient: "from-amber-400 to-yellow-500",
    features: [
      { text: "Lading Page Profissional", included: true },
      { text: "Sincronização com Google Agenda", included: true },
      { text: "Lembretes de Agendamento por E-mail", included: true },
      { text: "Confirmações e Lembretes via WhatsApp", included: false },
      { text: "Agendamento Direto pelo WhatsApp", included: false },
    ],
  },
  {
    level: "Enterprise",
    price: "R$ 149/mês",
    textColor: "text-orange-500",
    buttonGradient: "from-orange-500 to-red-500",
    isRecommended: true,
    features: [
      { text: "Lading Page Personalizada com a sua Marca", included: true },
      { text: "Sincronização com Google Agenda", included: true },
      { text: "Lembretes de Agendamento por E-mail", included: true },
      { text: "Confirmações e Lembretes via WhatsApp", included: true },
      { text: "Agendamento Direto pelo WhatsApp", included: false },
    ],
  },
  {
    level: "Premium",
    price: "R$ 189/mês",
    textColor: "text-indigo-600",
    buttonGradient: "from-indigo-600 to-violet-700",
    features: [
      { text: "Lading Page Personalizada com a sua Marca", included: true },
      { text: "Dominio Personalizado", included: true },
      { text: "Múltiplas Agendas (por Profissional ou Serviço)", included: true },
      { text: "Confirmações e Lembretes via WhatsApp", included: true },
      { text: "Agendamento Direto pelo WhatsApp", included: true },
    ],
  },
];

const CheckIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-green-500" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
);
const XIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" /></svg>
);

const InteractiveButton = ({ isSelected, gradientClass, children, planName }) => {
  const btnRef = useRef(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    if (!btnRef.current || !isSelected) return;
    const rect = btnRef.current.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  const whatsappNumber = "5547992085144";
  const message = encodeURIComponent(`Olá, tudo bem?\nEu vim pelo site, e me interessei pelo plano ${planName}, poderia me falar mais sobre ele?`);
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${message}`;

  return (
    <a
      href={whatsappLink}
      target="_blank"
      rel="noopener noreferrer"
      ref={btnRef}
      onMouseMove={handleMouseMove}
      className={`relative w-full mt-auto px-6 py-4 font-bold rounded-2xl overflow-hidden transition-all duration-500 group/btn flex items-center justify-center
        ${isSelected
          ? `bg-gradient-to-r ${gradientClass} text-white shadow-lg scale-[1.02]`
          : 'bg-gray-100 text-gray-400 hover:bg-gray-200'}`}
    >
      {isSelected && (
        <div
          className="absolute inset-0 pointer-events-none opacity-0 group-hover/btn:opacity-100 transition-opacity duration-300"
          style={{
            background: `radial-gradient(circle 80px at ${mousePos.x}px ${mousePos.y}px, rgba(255,255,255,0.3), transparent)`
          }}
        />
      )}
      <span className="relative z-10">{children}</span>
    </a>
  );
};

const PlanCard = ({ plan, isSelected, onClick }) => (
  <div
    onClick={onClick}
    className={`group cursor-pointer transition-all duration-500 ease-out relative p-[2px] rounded-3xl h-full 
      ${isSelected
        ? "scale-100 lg:scale-105 z-10 shadow-[0_20px_50px_rgba(0,0,0,0.1)]"
        : "z-0 scale-95 opacity-80 lg:opacity-90 hover:opacity-100"
      }`}
  >
    {isSelected && (
      <div className="absolute inset-0 rounded-3xl overflow-hidden pointer-events-none">
        <div className="absolute inset-[-100%] animate-[spin_5s_linear_infinite] bg-[conic-gradient(from_0deg,transparent,transparent,#312551,#205EA7,#FF5E00,transparent,transparent)]" />
      </div>
    )}

    <div className="relative h-full bg-white rounded-[22px] overflow-hidden flex flex-col z-10">
      <div className="p-8 flex flex-col h-full">
        <h3 className={`text-2xl font-bold text-center transition-colors duration-300 ${isSelected ? plan.textColor : 'text-gray-400'}`}>
          {plan.level}
        </h3>
        <p className={`text-4xl font-bold text-center my-8 transition-colors duration-300 ${isSelected ? 'text-gray-900' : 'text-gray-300'}`}>
          {plan.price}
        </p>

        <ul className="space-y-4 mb-8 flex-grow">
          {plan.features.map((feature, i) => (
            <li key={i} className="flex items-start gap-3">
              <div className="mt-1">{feature.included ? <CheckIcon /> : <XIcon />}</div>
              <span className={`text-sm font-medium transition-colors duration-300 ${isSelected ? 'text-gray-600' : 'text-gray-400'}`}>
                {feature.text}
              </span>
            </li>
          ))}
        </ul>

        <InteractiveButton 
          isSelected={isSelected} 
          gradientClass={plan.buttonGradient}
          planName={plan.level}
        >
          Selecionar Plano
        </InteractiveButton>
      </div>
    </div>
  </div>
);

const DetailsSection = () => {
  const [selectedPlan, setSelectedPlan] = useState(1);
  const [swiperInstance, setSwiperInstance] = useState(null);

  const handlePlanSelection = (index) => {
    setSelectedPlan(index);
    if (swiperInstance && swiperInstance.activeIndex !== index) {
      swiperInstance.slideTo(index);
    }
  };

  return (
    <section id="pricing" className="w-full bg-gray-50/50 py-16 sm:py-24 overflow-hidden">
      <style dangerouslySetInnerHTML={{
        __html: `
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .swiper { overflow: visible !important; }
      `}} />

      <div className="container px-4 sm:px-6 lg:px-8 mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-display text-gray-800 font-bold">
            Escolha o plano perfeito para você
          </h2>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            Todos os planos estão disponíveis para contratação imediata via WhatsApp.
          </p>
        </div>

        <div className="hidden lg:grid grid-cols-3 gap-8 items-stretch max-w-6xl mx-auto px-4">
          {plans.map((plan, index) => (
            <PlanCard
              key={index}
              plan={plan}
              isSelected={selectedPlan === index}
              onClick={() => handlePlanSelection(index)}
            />
          ))}
        </div>

        <div className="block lg:hidden relative px-4">
          <button className="swiper-prev-el absolute left-0 top-1/2 -translate-y-1/2 z-20 text-gray-400 hover:text-gray-600 transition-colors">
            <ChevronLeft size={40} strokeWidth={1.5} />
          </button>
          
          <button className="swiper-next-el absolute right-0 top-1/2 -translate-y-1/2 z-20 text-gray-400 hover:text-gray-600 transition-colors">
            <ChevronRight size={40} strokeWidth={1.5} />
          </button>

          <Swiper
            modules={[Navigation]}
            navigation={{
              prevEl: '.swiper-prev-el',
              nextEl: '.swiper-next-el',
            }}
            initialSlide={1} 
            onSwiper={setSwiperInstance} 
            slidesPerView={1.15}
            centeredSlides={true}
            spaceBetween={20}
            onSlideChange={(swiper) => setSelectedPlan(swiper.activeIndex)}
            className="!py-10"
          >
            {plans.map((plan, index) => (
              <SwiperSlide key={index} className="h-auto">
                <PlanCard
                  plan={plan}
                  isSelected={selectedPlan === index}
                  onClick={() => handlePlanSelection(index)}
                />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
};

export default DetailsSection;