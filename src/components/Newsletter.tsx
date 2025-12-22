import React, { useEffect } from "react";

const Newsletter = () => {
  useEffect(() => {
    const formContainer = document.getElementById('bitrix24-form-container');
    const scriptId = 'bitrix24-form-script';
    const styleId = 'bitrix24-custom-styles';

    if (!formContainer || document.getElementById(scriptId)) {
      return;
    }

    const script = document.createElement('script');
    script.id = scriptId;
    script.src = 'https://cdn.bitrix24.com.br/b35628201/crm/form/loader_1.js?' + (Date.now() / 180000 | 0);
    script.setAttribute('data-b24-form', 'inline/1/w6gv1h');
    script.async = true;
    script.setAttribute('data-skip-moving', 'true');
    
    formContainer.appendChild(script);

    const styleElement = document.createElement('style');
    styleElement.id = styleId;
    const cssStyles = `
      .b24-form {
        border-radius: 1.5rem !important;
        overflow: hidden !important;
        border: none !important;
      }
      .b24-form-wrapper {
         border: none !important;
      }
      .b24-form-control {
        border-radius: 0 !important;
      }
       .b24-form-btn {
        background-color: #f97116 !important;
        border-radius: 0.5rem !important;
        border: none !important;
      }
      .b24-form-btn:hover {
        background-color: #ea580c !important;
      }
      .b24-form-wrapper > div:last-child {
        display: none !important;
      }
      @media (max-width: 768px) {
        .b24-form-header {
          padding: 20px !important;
        }
        .b24-form-header-title {
          font-size: 24px !important;
        }
      }
    `;
    styleElement.innerHTML = cssStyles;
    document.head.appendChild(styleElement);

    const changeFormTexts = () => {
      if (!formContainer) return;
      const titleElement = formContainer.querySelector('.b24-form-header-title') as HTMLElement;
      const descriptionElement = formContainer.querySelector('.b24-form-header-description') as HTMLElement;
      if (titleElement) titleElement.innerText = 'Deixe seu Contato';
      if (descriptionElement) descriptionElement.innerText = 'Preencha os campos abaixo para entrarmos em contato.';
    };

    const observer = new MutationObserver((mutationsList, obs) => {
      for (const mutation of mutationsList) {
        if (mutation.type === 'childList' && mutation.addedNodes.length > 0) {
          changeFormTexts();
          obs.disconnect();
          return;
        }
      }
    });

    observer.observe(formContainer, { childList: true });
    
    return () => {
      const existingScript = document.getElementById(scriptId);
      if (existingScript) {
        existingScript.remove();
      }
      const existingStyles = document.getElementById(styleId);
      if (existingStyles) {
        existingStyles.remove();
      }
      if (formContainer) {
        formContainer.innerHTML = '';
      }
      observer.disconnect();
    };
  }, []);

  return (
    <section id="newsletter" className="bg-white py-16 md:py-0">
      <div className="section-container opacity-0 animate-on-scroll px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto flex flex-col items-center">
          <div className="flex items-center gap-4 mb-6">
          </div>
          
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold mb-6 text-center leading-tight">
            Não perca tempo e clientes com sistemas obsoletos
          </h2>
          <p className="text-lg sm:text-xl text-gray-700 mb-10 text-center max-w-3xl">
            Adote praticidade na comunicação com seu Cliente e revolucione sua empresa.
          </p>
          <div id="bitrix24-form-container" className="w-full max-w-2xl shadow-2xl rounded-[1.5rem] overflow-hidden"></div>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;