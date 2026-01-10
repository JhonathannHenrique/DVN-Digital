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
        background-color: #ffffff !important;
      }
      .b24-form-wrapper {
         border: none !important;
      }

      .b24-form-control-container {
        display: flex !important;
        flex-direction: column-reverse !important; 
        margin-bottom: 20px !important;
        position: relative !important;
      }

      .b24-form-control-label {
        position: relative !important; /* Remove o absolute do Bitrix */
        top: 0 !important;
        left: 0 !important;
        transform: none !important; /* Para a label não "voar" */
        display: block !important;
        margin-bottom: 8px !important; /* Espaço entre o título e o campo */
        font-size: 14px !important;
        font-weight: 600 !important;
        color: #4b5563 !important;
        pointer-events: none !important;
        width: 100% !important;
        opacity: 1 !important;
      }

      .b24-form-control {
        border-radius: 0.75rem !important;
        border: 1px solid #e2e8f0 !important;
        padding: 12px 16px !important;
        height: auto !important;
        background-color: #f8fafc !important;
        width: 100% !important;
        font-size: 16px !important;
      }

      textarea.b24-form-control {
        min-height: 100px !important;
        resize: vertical !important;
      }

      .b24-form-btn {
        background-color: #FE5C02 !important;
        color: #ffffff !important;
        font-weight: bold !important;
        font-size: 1.25rem !important;
        padding: 18px 48px !important;
        border-radius: 999px !important;
        border: none !important;
        box-shadow: 0 8px 0 #C44600, 0 15px 30px rgba(254, 92, 2, 0.4) !important;
        transition: all 0.2s ease !important;
        position: relative !important;
        top: 0 !important;
        text-transform: uppercase !important;
        cursor: pointer !important;
        width: 100% !important;
      }

      .b24-form-btn:hover {
        top: -2px !important;
        box-shadow: 0 10px 0 #C44600, 0 20px 35px rgba(254, 92, 2, 0.5) !important;
      }

      .b24-form-btn:active {
        top: 6px !important;
        box-shadow: 0 2px 0 #C44600, 0 5px 10px rgba(254, 92, 2, 0.3) !important;
      }

      .b24-form-btn-container {
        padding-bottom: 25px !important;
        padding-top: 15px !important;
      }

      .b24-form-wrapper > div:last-child {
        display: none !important;
      }
    `;

    styleElement.innerHTML = cssStyles;
    document.head.appendChild(styleElement);

    const changeFormTexts = () => {
      if (!formContainer) return;
      // Usando querySelectorAll para garantir que pegamos os elementos mesmo se houver delay na renderização
      const titleElement = formContainer.querySelector('.b24-form-header-title');
      const descriptionElement = formContainer.querySelector('.b24-form-header-description');
      if (titleElement) (titleElement as HTMLElement).innerText = 'Deixe seu Contato';
      if (descriptionElement) (descriptionElement as HTMLElement).innerText = 'Preencha os campos abaixo para entrarmos em contato.';
    };

    const observer = new MutationObserver((mutationsList, obs) => {
      for (const mutation of mutationsList) {
        if (mutation.type === 'childList' && mutation.addedNodes.length > 0) {
          setTimeout(changeFormTexts, 100); // Pequeno delay para garantir o carregamento do DOM interno
          obs.disconnect();
          return;
        }
      }
    });

    observer.observe(formContainer, { childList: true, subtree: true });

    return () => {
      const existingScript = document.getElementById(scriptId);
      if (existingScript) existingScript.remove();
      const existingStyles = document.getElementById(styleId);
      if (existingStyles) existingStyles.remove();
      if (formContainer) formContainer.innerHTML = '';
      observer.disconnect();
    };
  }, []);

  return (
    <section id="newsletter" className="bg-white py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto flex flex-col items-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold mb-6 text-center leading-tight">
            Não perca tempo e clientes com sistemas obsoletos
          </h2>
          <p className="text-lg sm:text-xl text-gray-700 mb-10 text-center max-w-3xl">
            Adote praticidade na comunicação com seu Cliente e revolucione sua empresa.
          </p>

          <div
            id="bitrix24-form-container"
            className="w-full max-w-2xl shadow-2xl rounded-[1.5rem] overflow-visible bg-white p-2"
          >
          </div>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;