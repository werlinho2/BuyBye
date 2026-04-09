export default function Testimonials() {
  const testimonials = [
    {
      name: "Mariana Costa",
      handle: "@maricosta.es",
      role: "Moradora de Jardim Camburi",
      text: "Me salvou na segunda de manhã! Faltou pó de café e leite pra começar o dia e resolvi tudo antes do banho. Praticidade nota 10!",
      rating: 5,
    },
    {
      name: "Rafael Oliveira",
      handle: "@rafa_oliveira92",
      role: "Cliente Frequente",
      text: "Eu nunca vi nada parecido em Vitória. O fato de não ter fila e eu mesmo pegar minha Coca gelada e pagar no Pix no próprio celular é mágico.",
      rating: 5,
    },
    {
      name: "Fernanda Lima",
      handle: "@nanda_lima.vix",
      role: "Estudante",
      text: "Adoro a variedade de snacks gostosos. Sempre passo lá antes das maratonas de séries finais de semana. Loja sempre limpa e super tecnológica.",
      rating: 5,
    }
  ];

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-brand/5 rounded-full blur-[80px] -translate-y-1/2 pointer-events-none"></div>
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-sm font-bold tracking-widest text-brand uppercase mb-4">
            Aprovação
          </h2>
          <h3 className="text-4xl md:text-5xl font-bold text-neutral-900 leading-tight">
            O que dizem da nossa experiência
          </h3>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <div key={i} className="bg-neutral-50 rounded-[2rem] p-8 border border-neutral-100 hover:border-brand/30 transition-colors shadow-sm hover:shadow-xl group">
              <div className="flex gap-1 mb-6">
                {[...Array(t.rating)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 text-[#FFB500] group-hover:scale-110 transition-transform" style={{ transitionDelay: `${i * 50}ms` }} fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-neutral-600 mb-8 italictext-lg font-medium leading-relaxed">
                "{t.text}"
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full p-[2px] bg-gradient-to-tr from-yellow-400 via-red-500 to-pink-500">
                  <div className="w-full h-full rounded-full border-2 border-white overflow-hidden bg-neutral-200">
                    <img src="/frente.jpg" alt={t.name} className="w-full h-full object-cover" />
                  </div>
                </div>
                <div>
                  <h4 className="font-bold text-neutral-900 text-sm flex items-center gap-1">
                    {t.name}
                    <svg className="w-4 h-4 text-blue-500" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/></svg>
                  </h4>
                  <span className="text-xs text-neutral-500 font-medium block">{t.handle}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
