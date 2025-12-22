import React, { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

// O componente FeatureCard permanece o mesmo
interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  index: number;
}

const FeatureCard = ({ icon, title, description, index }: FeatureCardProps) => {
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-fade-in");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => {
      if (cardRef.current) {
        observer.unobserve(cardRef.current);
      }
    };
  }, []);

  return (
    <div
      ref={cardRef}
      className={cn(
        "feature-card bg-white rounded-2xl shadow-lg border border-gray-100 opacity-0 p-6 sm:p-8",
        "hover:shadow-xl hover:-translate-y-1",
        "transition-all duration-300"
      )}
      style={{ animationDelay: `${0.1 * index}s` }}
    >
      <div className="rounded-xl bg-orange-100 w-12 h-12 flex items-center justify-center text-orange-500 mb-5">
        {icon}
      </div>
      <h3 className="text-xl font-bold mb-3 text-gray-900">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </div>
  );
};


const Features = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const elements = entry.target.querySelectorAll(".fade-in-element");
            elements.forEach((el, index) => {
              setTimeout(() => {
                el.classList.add("animate-fade-in");
              }, index * 100);
            });
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    // Fundo alterado para branco para destacar os cards
    <section className="py-12 sm:py-16 md:py-20 relative bg-white" id="features" ref={sectionRef}>
      <div className="container px-4 sm:px-6 lg:px-8 mx-auto">
        <div className="text-center mb-10 sm:mb-16">
          {/* Chip de título com novo estilo */}
          <div className="inline-block bg-orange-100 text-orange-600 text-sm font-semibold py-1 px-3 rounded-full mx-auto mb-4 opacity-0 fade-in-element">
            <span>Nossas Soluções</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4 opacity-0 fade-in-element">
            Coloque seu Negócio no <br className="hidden sm:block" /> Piloto Automático
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto opacity-0 fade-in-element">
            Automatize o agendamento, a comunicação e a captação de clientes para você focar no que realmente importa: o crescimento.
          </p>
        </div>

        {/* --- MUDANÇA PRINCIPAL NO LAYOUT AQUI --- */}
        {/* Usamos um grid com 2 colunas e definimos a posição de cada card manualmente */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          
          {/* Card 1: Ocupa a primeira linha e primeira coluna */}
          <div className="md:col-span-1">
            <FeatureCard
              icon={<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line><circle cx="12" cy="16" r="3"></circle><polyline points="12 14 12 16 13 17"></polyline></svg>}
              title="Sua Agenda no Piloto Automático"
              description="Permita que seus clientes agendem online 24/7. Sua agenda é atualizada em tempo real, eliminando conflitos e liberando seu tempo para o que realmente importa."
              index={0}
            />
          </div>

          {/* Card 2: Ocupa a primeira linha e segunda coluna */}
          <div className="md:col-span-1">
            <FeatureCard
              icon={<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>}
              title="Conexão Direta via WhatsApp"
              description="Reduza drasticamente o não comparecimento com lembretes e confirmações automáticas. Garanta sua agenda cheia e otimize seu faturamento."
              index={1}
            />
          </div>

          {/* Card 3: Ocupa a largura total (as duas colunas) na segunda linha */}
          <div className="md:col-span-2">
            <FeatureCard
              icon={<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><rect x="2" y="3" width="20" height="18" rx="2" ry="2"></rect><line x1="2" y1="8" x2="22" y2="8"></line><line x1="6" y1="5" x2="6" y2="5.01"></line><line x1="10" y1="5" x2="10" y2="5.01"></line></svg>}
              title="Sua Vitrine Digital Profissional"
              description="Cause uma primeira impressão memorável. Tenha uma página exclusiva para seu negócio, projetada para atrair, converter e fidelizar clientes online."
              index={2}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;