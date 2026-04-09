"use client";

import Link from "next/link";
import Image from "next/image";

const products = [
  { id: 1, name: "Snacks Importados", tag: "Mais Vendido", color: "bg-orange-500/10 text-orange-600 border-orange-500/20" },
  { id: 2, name: "Bebidas Geladas", tag: "Refrescante", color: "bg-blue-500/10 text-blue-600 border-blue-500/20" },
  { id: 3, name: "Chocolates Premium", tag: "Oferta", color: "bg-brand/10 text-brand border-brand/20" },
  { id: 4, name: "Opções Saudáveis", tag: "Fit", color: "bg-green-500/10 text-green-600 border-green-500/20" },
];

export default function ProductHighlights() {
  return (
    <section id="produtos" className="py-24 bg-white relative">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <Link href="/produtos" className="hover:opacity-80 transition-opacity">
              <h2 className="text-sm font-bold tracking-widest text-brand uppercase mb-4 inline-block">
                Nossa Seleção
              </h2>
            </Link>
            <h3 className="text-4xl md:text-5xl font-bold text-neutral-900 leading-tight">
              O que você encontra na <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary to-secondary-hover">Jardim Camburi</span>
            </h3>
          </div>
          <Link href="/produtos" className="hidden md:inline-flex items-center gap-2 font-semibold text-brand hover:text-brand-hover transition-colors group">
            Ver mix completo
            <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <Link 
              href="/produtos"
              key={product.id}
              className="group relative h-80 rounded-[2rem] bg-neutral-50 border border-neutral-100 p-6 flex flex-col justify-end overflow-hidden hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 cursor-pointer block text-left"
            >
              <div className="absolute inset-0 bg-gradient-to-t from-neutral-900/80 via-neutral-900/20 to-transparent z-10"></div>
              
              {/* Product Background Abstract Simulation */}
              <div className="absolute inset-0 z-0 bg-[url('/frente.jpg')] bg-cover bg-center group-hover:scale-110 transition-transform duration-700 opacity-20 grayscale group-hover:grayscale-0"></div>
              
              <div className="absolute top-6 left-6 z-20">
                <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-white/90 backdrop-blur border ${product.color}`}>
                  {product.tag}
                </span>
              </div>
              
              <div className="relative z-20 transform group-hover:-translate-y-2 transition-transform duration-500">
                <h4 className="text-2xl font-bold text-white mb-2">{product.name}</h4>
                <div className="flex items-center gap-2 text-white/80 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <span>Pegar agora</span>
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <Link href="/produtos" className="mt-8 md:hidden w-full inline-flex justify-center items-center gap-2 border-2 border-neutral-200 rounded-full py-3.5 font-semibold text-neutral-700 hover:bg-neutral-50 transition-colors">
          Ver mix completo
        </Link>
      </div>
    </section>
  );
}
