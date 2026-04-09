import Header from "@/components/Header";

import HowItWorks from "@/components/HowItWorks";
import VideoGuide from "@/components/VideoGuide";
import ProductHighlights from "@/components/ProductHighlights";
import TechFeatures from "@/components/TechFeatures";
import Testimonials from "@/components/Testimonials";
import InstagramSection from "@/components/InstagramSection";
import Footer from "@/components/Footer";
import FadeIn from "@/components/FadeIn";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col font-[family-name:var(--font-geist-sans)] selection:bg-brand selection:text-white">
      <Header />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative w-full overflow-hidden pt-24 pb-32 md:pt-32 md:pb-40">
          {/* Background Image Setup */}
          <div className="absolute inset-0 -z-20">
            <Image
              src="/frente.jpg"
              alt="Fachada da loja BuyBye"
              fill
              className="object-cover object-center"
              priority
            />
          </div>
          {/* Overlay to ensure text readability */}
          <div className="absolute inset-0 -z-10 bg-white/85 backdrop-blur-[2px]"></div>
          
          <div className="container mx-auto px-4 md:px-6 relative z-10">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
              
              {/* Text Content */}
              <FadeIn direction="up">
                <div className="flex flex-col justify-center space-y-8">
                <div className="space-y-4">
                  <div className="inline-flex items-center rounded-full border border-secondary/30 bg-secondary/10 px-3 py-1 text-sm font-medium text-secondary-hover">
                    <span className="flex h-2 w-2 rounded-full bg-secondary mr-2 animate-pulse"></span>
                    Unidade Jardim Camburi
                  </div>
                  <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight text-neutral-900 leading-[1.1]">
                    O futuro do varejo <br className="hidden sm:block" />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand to-brand-hover">chegou até você.</span>
                  </h1>
                  <p className="max-w-[600px] text-lg text-neutral-700 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed font-medium drop-shadow-sm">
                    Compre de forma inteligente em Jardim Camburi. Sem filas, sem caixas, sem complicação. 
                    Pegue o que precisa e simplesmente BuyBye.
                  </p>
                </div>
                
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link href="#como-funciona" className="inline-flex items-center justify-center rounded-full bg-brand px-8 py-3.5 text-sm font-medium text-white shadow-lg shadow-brand/30 transition-all hover:bg-brand-hover hover:scale-105 hover:shadow-brand/40">
                    Como Funciona
                  </Link>
                  <Link href="/produtos" className="inline-flex items-center justify-center rounded-full bg-secondary px-8 py-3.5 text-sm font-bold text-neutral-900 shadow-lg shadow-secondary/30 transition-all hover:bg-secondary-hover hover:scale-105 hover:shadow-secondary/40">
                    Ver Produtos
                  </Link>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-8 pt-8 border-t border-neutral-200/60 w-fit">
                  <div>
                    <div className="text-3xl font-bold text-neutral-900">24/7</div>
                    <div className="text-sm font-medium text-neutral-500">Funcionamento</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-neutral-900">0</div>
                    <div className="text-sm font-medium text-neutral-500">Filas e Caixas</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-neutral-900">100%</div>
                    <div className="text-sm font-medium text-neutral-500">Prático</div>
                  </div>
                </div>
                </div>
              </FadeIn>

              {/* Visual Presentation */}
              <FadeIn direction="left" delay={200}>
                <div className="relative mx-auto w-full max-w-[500px] lg:max-w-none flex justify-center lg:justify-end">
                <div className="relative w-full aspect-square max-w-[500px]">
                  {/* Decorative Elements */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-to-tr from-brand/10 to-brand/30 rounded-full blur-3xl -z-10 mix-blend-multiply"></div>
                  
                  {/* Phone Mockup or Conceptual Image */}
                  <div className="relative w-full h-full rounded-[2.5rem] bg-white border border-neutral-200/60 shadow-2xl overflow-hidden flex flex-col pt-8 backdrop-blur-xl bg-white/80">
                    
                    <div className="px-8 pb-6 flex-1 flex flex-col">
                      <div className="flex items-center justify-between mb-8 text-neutral-800">
                        <div className="font-semibold text-lg">Meu Carrinho</div>
                        <div className="p-2 bg-neutral-100 rounded-full">
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path></svg>
                        </div>
                      </div>
                      
                      <div className="flex-1 space-y-4">
                        {[1, 2, 3].map((i) => (
                          <div key={i} className="flex items-center gap-4 p-4 rounded-2xl bg-neutral-50 border border-neutral-100 shadow-sm">
                            <div className="w-12 h-12 rounded-xl bg-neutral-200 animate-pulse"></div>
                            <div className="flex-1">
                              <div className="h-4 w-24 bg-neutral-200 rounded animate-pulse mb-2"></div>
                              <div className="h-3 w-16 bg-brand/20 rounded animate-pulse"></div>
                            </div>
                            <div className="font-medium">R$ 9,90</div>
                          </div>
                        ))}
                      </div>

                      <div className="mt-8 relative group">
                        <div className="absolute -inset-1 bg-gradient-to-r from-brand to-brand/80 rounded-[2rem] blur opacity-30 group-hover:opacity-50 transition duration-500"></div>
                        <button className="relative w-full py-4 bg-neutral-900 text-white rounded-[2rem] font-medium flex items-center justify-center gap-2 hover:bg-neutral-800 transition-colors">
                          <svg className="w-5 h-5 text-brand" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                          </svg>
                          Pagamento Aprovado
                        </button>
                      </div>
                    </div>
                  </div>
                  
                  {/* Floating badges */}
                  <div className="absolute -left-6 top-1/4 bg-white p-4 rounded-2xl shadow-xl border border-neutral-100 flex items-center gap-3 animate-bounce shadow-brand/10" style={{ animationDuration: '3s' }}>
                    <div className="w-10 h-10 rounded-full bg-green-100 text-green-600 flex items-center justify-center flex-shrink-0">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                    </div>
                    <div>
                      <div className="text-xs text-neutral-500 font-medium">Reconhecimento</div>
                      <div className="text-sm font-bold text-neutral-900">Instantâneo</div>
                    </div>
                  </div>

                </div>
                </div>
              </FadeIn>
            </div>
          </div>
        </section>

        <FadeIn direction="up">
          <HowItWorks />
        </FadeIn>
        
        <FadeIn direction="none" delay={100}>
          <VideoGuide />
        </FadeIn>
        

        
        <FadeIn direction="up">
          <ProductHighlights />
        </FadeIn>
        
        <FadeIn direction="up">
          <TechFeatures />
        </FadeIn>

        <FadeIn direction="up">
          <Testimonials />
        </FadeIn>

        <FadeIn direction="up">
          <InstagramSection />
        </FadeIn>
      </main>
      
      <Footer />
    </div>
  );
}
