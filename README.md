# DVN Digital · Landing page

Landing page de vendas desenvolvida para a DVN Digital, que oferece uma plataforma de gestão de agendamentos para pequenos negócios.

**Acesse:** https://dvndigital.vercel.app

## Sobre

A página apresenta o produto, compara os planos e leva o visitante a falar com a empresa, pelo WhatsApp a partir do plano escolhido ou por um formulário de contato integrado ao CRM Bitrix24. É uma página única em React com TypeScript, montada sobre uma base gerada no Lovable (Vite + shadcn/ui) e depois personalizada no código.

## Funcionalidades

- **Hero** com a imagem do painel de agendamento girando em 3D conforme o mouse (desligado no celular).
- **Soluções**: cartões com os pontos fortes do produto (agenda online, lembretes pelo WhatsApp, página própria do negócio).
- **Planos** (Basic, Premium e Enterprise) em carrossel com Swiper, com o que cada um inclui e não inclui. O botão de cada plano abre o WhatsApp com uma mensagem pronta citando o plano.
- **Contato** com o formulário do Bitrix24 incorporado e estilizado para seguir a identidade da página.
- Menu fixo com efeito de vidro (blur) e menu móvel, rolagem suave entre seções e animações de entrada ao rolar a página.
- Layout responsivo.

## Tecnologias

- React 18 e TypeScript
- Vite 5 (com `@vitejs/plugin-react-swc`)
- Tailwind CSS e componentes shadcn/ui (Radix UI)
- Swiper (carrossel dos planos)
- React Router
- Bitrix24 (formulário de captação de leads)
- ESLint

## Como rodar

Pré-requisito: Node.js 18 ou superior.

```bash
npm install
npm run dev       # ambiente de desenvolvimento
npm run build     # build de produção em dist/
npm run preview   # serve o build localmente
npm run lint
```

Não usa variáveis de ambiente.

## Estrutura

```
src/
├── App.tsx                    # rotas (página inicial e 404)
├── pages/
│   ├── Index.tsx              # monta as seções da landing page
│   └── NotFound.tsx
├── components/
│   ├── Navbar.tsx             # menu fixo e menu móvel
│   ├── Hero.tsx               # abertura com efeito 3D
│   ├── SpecsSection.tsx       # frase de destaque
│   ├── DetailsSection.tsx     # planos e botões de WhatsApp
│   ├── Solutions.tsx          # soluções do produto
│   ├── Contact.tsx            # formulário Bitrix24
│   ├── Footer.tsx
│   └── ui/                    # componentes shadcn/ui
├── hooks/
└── lib/
public/                        # imagens, logo e fonte
```

## Autor

**Jhonathan Henrique**, desenvolvedor de software, formado em Análise e Desenvolvimento de Sistemas e cursando pós-graduação em Engenharia de Software. Santa Catarina.

- Site: [jhonathanhenrique.com.br](https://jhonathanhenrique.com.br)
- LinkedIn: [linkedin.com/in/jhonathannhenrique](https://www.linkedin.com/in/jhonathannhenrique/)
