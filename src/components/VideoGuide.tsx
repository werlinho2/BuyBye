export default function VideoGuide() {
  return (
    <section className="py-20 bg-neutral-900 text-white relative overflow-hidden">
      {/* Decoração estilosa de fundo */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-brand/20 rounded-full blur-[100px] pointer-events-none mix-blend-screen opacity-50"></div>
      
      <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
        <div className="max-w-2xl mx-auto mb-12">
          <h2 className="text-sm font-bold tracking-widest text-brand uppercase mb-4">
            Tutorial Rápido
          </h2>
          <h3 className="text-3xl md:text-5xl font-bold mb-4">
            Veja como é prático se cadastrar
          </h3>
          <p className="text-neutral-400 text-lg">
            Preparamos um vídeo super rápido mostrando exatamente como você baixa o app, faz o registro em menos de 1 minuto e abre as portas da nossa unidade autônoma.
          </p>
        </div>

        {/* Video Placeholder Container */}
        <div className="relative max-w-4xl mx-auto w-full aspect-video bg-neutral-800 rounded-3xl shadow-2xl border border-neutral-700/50 overflow-hidden group cursor-pointer">
          {/* Fundo simulado de vídeo, pode ser substituído depois por um <video> ou <iframe> real */}
          <div className="absolute inset-0 bg-neutral-900 flex items-center justify-center transition-transform duration-700 group-hover:scale-105">
            {/* Imagem de poster do vídeo simulada */}
            <div className="absolute inset-0 bg-gradient-to-tr from-brand/10 to-secondary/10"></div>
            
            {/* Ícone de Play */}
            <div className="relative w-20 h-20 md:w-24 md:h-24 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center border border-white/20 shadow-xl group-hover:bg-brand/90 group-hover:border-brand-hover transition-all duration-300">
              <svg className="w-8 h-8 md:w-10 md:h-10 text-white ml-2" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
            </div>
          </div>
          
          {/* Textinho que fica ali em baixo no player (opicional) */}
          <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <div className="bg-neutral-950/80 backdrop-blur px-4 py-2 rounded-lg text-sm font-medium text-white shadow">
              Tutorial BuyBye Jardim Camburi.mp4
            </div>
            <div className="bg-brand text-white px-3 py-1 rounded text-xs font-bold uppercase tracking-wider">
              1:25
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
