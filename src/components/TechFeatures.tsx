"use client";

const features = [
  {
    title: "100% Autônomo",
    description: "Nossa tecnologia permite que a loja funcione 24 horas por dia, 7 dias por semana, sem nenhum funcionário no caixa.",
    icon: (
      <svg className="w-8 h-8 text-brand" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    )
  },
  {
    title: "Segurança de Ponta",
    description: "Monitoramento inteligente por câmeras de IA que garantem uma experiência segura tanto para você quanto para a loja.",
    icon: (
      <svg className="w-8 h-8 text-secondary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    )
  },
  {
    title: "Eco-friendly",
    description: "Redução no uso de papéis e otimização de energia. Seu comprovante é 100% digital e vai direto pro seu e-mail ou app.",
    icon: (
      <svg className="w-8 h-8 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    )
  }
];

export default function TechFeatures() {
  return (
    <section className="py-24 bg-neutral-950 relative overflow-hidden text-neutral-100">
      {/* Abstract Glowing Grid Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          <div className="space-y-8">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand/10 border border-brand/20 text-brand text-sm font-bold uppercase tracking-wider mb-6">
                <span className="w-2 h-2 rounded-full bg-brand animate-ping"></span>
                Tecnologia
              </div>
              <h2 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
                Inovação que simplifica a sua vida.
              </h2>
              <p className="text-xl text-neutral-400">
                A BuyBye utiliza o que há de mais moderno em inteligência artificial e visão computacional para que você não perca tempo na hora de comprar.
              </p>
            </div>
            
            <div className="space-y-6">
              {features.map((feature, i) => (
                <div key={i} className="flex gap-4 p-4 rounded-2xl hover:bg-white/5 transition-colors border border-transparent hover:border-white/10 group">
                  <div className="w-14 h-14 rounded-full bg-white/5 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                    {feature.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-1 text-white">{feature.title}</h3>
                    <p className="text-neutral-400 leading-relaxed max-w-md">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="relative h-[600px] w-full rounded-3xl overflow-hidden border border-white/10 shadow-2xl">
            <div className="absolute inset-0 bg-neutral-900 animate-pulse"></div>
            {/* Aqui poderia ser um vídeo ou imagem high-tech rolando, como não temos, criamos um placeholder animado super tecnológico */}
            <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-neutral-900 to-black">
              <div className="relative w-64 h-64">
                <div className="absolute inset-0 border-2 border-brand/30 rounded-full animate-[spin_10s_linear_infinite]"></div>
                <div className="absolute inset-4 border-2 border-dashed border-secondary/40 rounded-full animate-[spin_15s_linear_infinite_reverse]"></div>
                <div className="absolute inset-12 border-2 border-white/10 rounded-full flex items-center justify-center">
                  <span className="text-brand font-bold tracking-[0.2em] font-mono text-sm">BUYBYE AI</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
