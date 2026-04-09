import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="px-4 md:px-6 pb-4 md:pb-6 mt-12 relative z-20">
      {/* 
        Footer Flutuante ("Island Footer")
        Em vez de ser um bloco reto clássico, ele é contido com bordas bem arredondadas,
        textura escura premium e decorações em desfoque no fundo
      */}
      <div className="bg-neutral-950 rounded-[2.5rem] md:rounded-[4rem] relative overflow-hidden shadow-2xl">
        
        {/* Abstract Glowing Backgrounds */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand/30 rounded-full blur-[100px] opacity-40 mix-blend-screen pointer-events-none translate-x-1/3 -translate-y-1/3"></div>
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-secondary/10 rounded-full blur-[120px] opacity-20 pointer-events-none -translate-x-1/2 translate-y-1/2"></div>
        <div className="absolute inset-0 bg-[url('/frente.jpg')] bg-cover opacity-5 mix-blend-overlay grayscale pointer-events-none"></div>

        <div className="container mx-auto px-8 md:px-16 pt-20 pb-10 relative z-10">
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-20 text-neutral-300">
            
            {/* Branding Column */}
            <div className="space-y-6 lg:pr-8">
              <div className="relative h-12 w-48 mb-6 p-2 bg-white/5 rounded-2xl backdrop-blur-md border border-white/10 flex items-center justify-center">
                <div className="relative w-full h-full">
                  <Image 
                    src="/LOGO_BUYBYE_Branco.png" 
                    alt="BuyBye Logo" 
                    fill
                    className="object-contain" // Supondo que você tem esse arquivo branco como listado anteriormente
                  />
                </div>
              </div>
              <p className="text-neutral-400 leading-relaxed font-medium">
                A primeira loja 100% autônoma que entende a sua correria. Passou, pegou, pagou, <span className="text-brand font-bold">BuyBye!</span>
              </p>
              <div className="flex gap-4 pt-4">
                <a href="https://www.instagram.com/buybye_vitoria/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 px-4 py-3 rounded-full border border-neutral-700 bg-neutral-900/50 text-white hover:bg-gradient-to-tr hover:from-pink-600 hover:to-orange-500 hover:border-transparent hover:scale-105 transition-all duration-300 shadow-lg group">
                  <svg className="w-5 h-5 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
                  <span className="text-sm font-semibold group-hover:text-white text-neutral-300">@buybye_vitoria</span>
                </a>
              </div>
            </div>

            {/* Address Column */}
            <div>
              <h4 className="font-bold text-white mb-6 uppercase text-sm tracking-[0.2em]">Unidade</h4>
              <ul className="space-y-4">
                <li className="flex items-start gap-4 p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-brand/40 transition-colors">
                  <div className="bg-brand/20 text-brand p-3 rounded-xl flex-shrink-0 mt-1">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                  </div>
                  <div>
                    <strong className="block text-white mb-1">Jardim Camburi</strong>
                    <span className="text-neutral-400 text-sm block mb-2">Av. Norte Sul, 1234 - Vitória, ES</span>
                    <span className="inline-block px-3 py-1 bg-green-500/20 text-green-400 text-xs font-bold rounded-full">Aberto 24 hrs</span>
                  </div>
                </li>
              </ul>
            </div>
            
            {/* Quick Links Column */}
            <div className="lg:pl-8">
              <h4 className="font-bold text-white mb-6 uppercase text-sm tracking-[0.2em]">Navegação</h4>
              <ul className="space-y-4">
                <li>
                  <Link href="/#como-funciona" className="text-neutral-400 hover:text-white flex items-center gap-2 group transition-colors">
                    <span className="w-1.5 h-1.5 rounded-full bg-neutral-600 group-hover:bg-brand transition-colors"></span>
                    Como Funciona
                  </Link>
                </li>
                <li>
                  <Link href="/#produtos" className="text-neutral-400 hover:text-white flex items-center gap-2 group transition-colors">
                    <span className="w-1.5 h-1.5 rounded-full bg-neutral-600 group-hover:bg-secondary transition-colors"></span>
                    Produtos
                  </Link>
                </li>
                <li>
                  <Link href="/#sobre" className="text-neutral-400 hover:text-white flex items-center gap-2 group transition-colors">
                    <span className="w-1.5 h-1.5 rounded-full bg-neutral-600 group-hover:bg-brand transition-colors"></span>
                    Nossa Empresa
                  </Link>
                </li>
              </ul>
            </div>

            {/* Franchise Column */}
            <div className="bg-gradient-to-br from-brand/10 to-brand/5 border border-brand/20 p-6 rounded-3xl flex flex-col justify-between">
              <div>
                <h4 className="font-bold text-white mb-4 uppercase text-sm tracking-[0.1em] flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-brand animate-pulse"></span>
                  Seja um Franqueado
                </h4>
                <p className="text-neutral-400 mb-6 text-sm leading-relaxed">
                  Traga a tecnologia da **BuyBye** para sua cidade ou condomínio e inove no varejo local.
                </p>
              </div>
              <a href="https://buybye.com.br" target="_blank" rel="noopener noreferrer" className="w-full bg-brand text-white font-bold py-3.5 rounded-xl hover:bg-brand-hover transition-colors shadow-lg shadow-brand/20 text-center block">
                Falar com expansão
              </a>
            </div>

          </div>
          
          {/* Copyright Bar */}
          <div className="pt-8 border-t border-neutral-800 flex flex-col md:flex-row items-center justify-between gap-6">
            <p className="text-sm text-neutral-500">
              &copy; {new Date().getFullYear()} <span className="font-bold text-neutral-300">BuyBye Vitória</span>. Todos os direitos reservados.
            </p>
            <div className="flex gap-6 text-sm font-medium text-neutral-500">
              <Link href="/termos" className="hover:text-white transition-colors">Termos de Uso</Link>
              <Link href="/privacidade" className="hover:text-white transition-colors">Políticas de Privacidade</Link>
            </div>
          </div>
          
        </div>
      </div>
    </footer>
  );
}
