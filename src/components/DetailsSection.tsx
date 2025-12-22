import React, { useState } from "react";
import { Swiper, SwiperSlide } from 'swiper/react';
import { Swiper as SwiperCore } from 'swiper';
import { Navigation } from 'swiper/modules';
import { ChevronLeft, ChevronRight } from "lucide-react";
import 'swiper/css';
import 'swiper/css/navigation';

const plans = [
    {
      level: "Basic",
      price: "R$ 59/mês",
      textColor: "text-amber-500",
      buttonGradient: "bg-gradient-to-r from-amber-400 to-yellow-500",
      buttonHover: "hover:brightness-110",
      gradientFrom: "rgba(245, 158, 11, 0.25)",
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
      price: "R$ 99/mês",
      textColor: "text-orange-500",
      buttonGradient: "bg-gradient-to-r from-orange-500 to-red-500",
      buttonHover: "hover:brightness-110",
      gradientFrom: "rgba(249, 115, 22, 0.25)",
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
      price: "R$ 149/mês",
      textColor: "text-indigo-600",
      buttonGradient: "bg-gradient-to-r from-indigo-600 to-violet-700",
      buttonHover: "hover:brightness-110",
      gradientFrom: "rgba(79, 70, 229, 0.25)",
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

const PlanCard = ({ plan, isSelected, onClick }: any) => (
  <div
    onClick={onClick}
    className={`cursor-pointer transition-transform duration-300 ease-in-out relative h-full ${isSelected ? "scale-105 z-10" : "hover:scale-102 z-0 opacity-50 lg:opacity-100"}`}
  >
    <div
      style={{ '--gradient-from': plan.gradientFrom } as React.CSSProperties}
      className={`h-full bg-white rounded-2xl shadow-lg overflow-hidden relative border
        ${isSelected ? 'border-gray-300' : 'border-transparent'}
        before:content-[''] before:absolute before:inset-x-0 before:top-0 before:h-2/3
        before:bg-gradient-to-b before:from-[var(--gradient-from)] before:to-transparent
        before:transition-opacity before:duration-500 before:ease-in-out before:pointer-events-none
        ${isSelected ? 'before:opacity-100' : 'before:opacity-0'}
        ${plan.isRecommended ? 'shadow-2xl' : ''}`}
    >
      <div className="p-8 relative z-10 flex flex-col h-full">
        <h3 className={`text-3xl font-bold text-center ${plan.textColor}`}>{plan.level}</h3>
        <p className="text-4xl font-bold text-center text-gray-900 my-10">{plan.price}</p>
        <ul className="space-y-5 mb-8">
          {plan.features.map((feature: any, i: number) => (
            <li key={i} className="flex items-center gap-3">
              {feature.included ? <CheckIcon /> : <XIcon />}
              <span className="text-gray-700">{feature.text}</span>
            </li>
          ))}
        </ul>
        <button
          className={`w-full mt-auto px-6 py-3 text-white font-semibold rounded-lg transition-all duration-300 transform
            ${isSelected ? `${plan.buttonGradient} ${plan.buttonHover} scale-100` : 'bg-gray-300 scale-95'}`}
        >
          Selecionar Plano
        </button>
      </div>
    </div>
  </div>
);

const DetailsSection = () => {
  const [selectedPlan, setSelectedPlan] = useState(1);
  const [swiperInstance, setSwiperInstance] = useState<SwiperCore | null>(null);

  const handlePlanSelection = (index: number) => {
    setSelectedPlan(index);
    if (swiperInstance) {
      swiperInstance.slideTo(index);
    }
  };

  return (
    <section id="pricing" className="w-full bg-gray-50/50 py-16 sm:py-24">
      <div className="container px-4 sm:px-6 lg:px-8 mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-display text-gray-800 font-bold">
            Escolha o plano perfeito para você
          </h2>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            Soluções escaláveis para o seu negócio decolar. Comece hoje mesmo e otimize seus agendamentos.
          </p>
        </div>

        <div className="hidden lg:grid grid-cols-3 gap-8 items-center max-w-5xl mx-auto">
          {plans.map((plan, index) => (
            <PlanCard
              key={index}
              plan={plan}
              isSelected={selectedPlan === index}
              onClick={() => handlePlanSelection(index)} 
            />
          ))}
        </div>

        <div className="block lg:hidden relative">
          <button className="swiper-prev-el absolute left-0 top-1/2 -translate-y-1/2 z-20 text-gray-400 p-1">
            <ChevronLeft size={32} />
          </button>
          <button className="swiper-next-el absolute right-0 top-1/2 -translate-y-1/2 z-20 text-gray-400 p-1">
            <ChevronRight size={32} />
          </button>

          <Swiper
            modules={[Navigation]}
            navigation={{
              prevEl: '.swiper-prev-el',
              nextEl: '.swiper-next-el',
            }}
            initialSlide={1} 
            onSwiper={setSwiperInstance} 
            slidesPerView={1.2}
            centeredSlides={true}
            spaceBetween={20}
            onSlideChange={(swiper) => setSelectedPlan(swiper.realIndex)}
            className="py-6"
          >
            {plans.map((plan, index) => (
              <SwiperSlide key={index}>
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