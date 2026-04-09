import React from 'react';

const steps = [
  {
    id: '01',
    title: 'Baixe o App BuyBye',
    description: 'Tudo começa no seu celular. Baixe nosso aplicativo gratuitamente nas lojas virtuais e faça um cadastro rápido.',
    icon: (
      <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    id: '02',
    title: 'Libere a Porta',
    description: 'Chegou na unidade Jardim Camburi? Abra o app, escaneie o QR Code na entrada e a porta se abrirá magicamente para você.',
    icon: (
      <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
      </svg>
    ),
  },
  {
    id: '03',
    title: 'Escolha seus Produtos',
    description: 'Basta escanear o código de barras dos produtos desejados usando a câmera no próprio app e eles vão direto para o seu carrinho virtual.',
    icon: (
      <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
      </svg>
    ),
  },
  {
    id: '04',
    title: 'Pagamento e BuyBye!',
    description: 'Basta finalizar pelo próprio aplicativo e o pagamento é feito na hora pelo cartão cadastrado ou Pix. Simples assim, já pode ir!',
    icon: (
      <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  }
];

export default function HowItWorks() {
  return (
    <section id="como-funciona" className="py-24 bg-white relative overflow-hidden">
      {/* Decorative Background gradient */}
      <div className="absolute top-0 right-0 -m-32 w-96 h-96 bg-secondary/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 -m-32 w-96 h-96 bg-brand/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-brand font-semibold tracking-wider uppercase text-sm">Praticidade</h2>
          <h3 className="text-4xl md:text-5xl font-bold text-neutral-900 leading-tight">
            Tudo feito pelo App <span className="text-brand text-transparent bg-clip-text bg-gradient-to-r from-brand to-brand-hover">BuyBye</span>
          </h3>
          <p className="text-lg text-neutral-600">
            A experiência de compra mais rápida que você já viu. Você faz tudo sozinho, direto da palma da sua mão. Zero filas e máxima conveniência.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-x-8 md:gap-y-12">
          {steps.map((step, index) => (
            <div key={step.id} className="relative group">
              {/* Connector line for desktop */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-[2.5rem] left-[50%] w-full h-[2px] bg-neutral-100 -z-10 group-hover:bg-brand/20 transition-colors duration-500">
                  <div className="absolute top-0 left-0 h-full bg-brand/50 w-0 group-hover:w-full transition-all duration-700 ease-out"></div>
                </div>
              )}
              
              <div className="flex flex-col items-center text-center">
                {/* Icon Circle */}
                <div className="relative mb-6">
                  {/* Glowing backdrop */}
                  <div className="absolute -inset-2 bg-gradient-to-tr from-brand to-secondary opacity-0 group-hover:opacity-40 rounded-full blur transition duration-500"></div>
                  
                  <div className="w-20 h-20 bg-neutral-900 rounded-[1.5rem] flex items-center justify-center shadow-xl group-hover:-translate-y-2 group-hover:shadow-brand/25 transition-all duration-300 relative z-10 overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-brand to-brand-hover opacity-0 group-hover:opacity-100 transition duration-500"></div>
                    <div className="relative z-10 group-hover:scale-110 transition-transform duration-300">
                      {step.icon}
                    </div>
                  </div>
                  
                  {/* Step Number Badge */}
                  <div className="absolute -top-2 -right-2 bg-white text-brand border border-neutral-100 font-bold text-sm w-7 h-7 flex items-center justify-center rounded-full shadow-sm z-20">
                    {index + 1}
                  </div>
                </div>
                
                <h4 className="text-xl font-bold text-neutral-900 mb-3 group-hover:text-brand transition-colors">
                  {step.title}
                </h4>
                
                <p className="text-neutral-500 text-sm leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Call to action */}
        <div className="mt-20 flex justify-center">
          <div className="bg-neutral-50 border border-neutral-100 p-8 rounded-3xl flex flex-col md:flex-row items-center gap-6 justify-between max-w-4xl w-full shadow-sm">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-brand/10 text-brand rounded-2xl flex items-center justify-center flex-shrink-0">
                <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
              </div>
              <div className="text-left">
                <div className="font-bold text-neutral-900 text-lg">Comece agora mesmo</div>
                <div className="text-neutral-500 text-sm">Disponível para iOS e Android</div>
              </div>
            </div>
            <div className="flex gap-4">
              <a href="https://apps.apple.com/br/app/buybye-smart/id1597982933" target="_blank" rel="noreferrer" className="bg-neutral-900 text-white px-6 py-2.5 rounded-full font-semibold text-sm hover:bg-neutral-800 transition-colors shadow-lg">
                App Store
              </a>
              <a href="https://play.google.com/store/apps/details?id=com.buybyesmart&hl=pt" target="_blank" rel="noreferrer" className="bg-neutral-900 text-white px-6 py-2.5 rounded-full font-semibold text-sm hover:bg-neutral-800 transition-colors shadow-lg">
                Google Play
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
