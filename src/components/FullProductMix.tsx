"use client";

import { useState } from "react";
import { X, Package, ShoppingBag } from "lucide-react";

const categories = [
  { id: "bebidas", name: "Bebidas & Adega" },
  { id: "snacks", name: "Snacks & Salgadinhos" },
  { id: "doces", name: "Chocolates & Doces" },
  { id: "saudaveis", name: "Fit & Saudáveis" },
  { id: "conveniencia", name: "Conveniência" },
];

const mix = [
  { category: "bebidas", name: "Refrigerantes Gelados", desc: "Coca-Cola, Guaraná, Sucos variados" },
  { category: "bebidas", name: "Cervejas Especiais", desc: "Long necks, artesanais e opções premium" },
  { category: "bebidas", name: "Adega BuyBye", desc: "Vinhos selecionados e espumantes" },
  { category: "bebidas", name: "Energéticos", desc: "Red Bull, Monster e isotônicos" },
  
  { category: "snacks", name: "Salgadinhos Importados", desc: "Pringles, Doritos importados e exclusivos" },
  { category: "snacks", name: "Castanhas e Amendoins", desc: "Opções para tira-gosto" },
  { category: "snacks", name: "Pipocas de Microondas", desc: "Diversos sabores para seu filme" },
  
  { category: "doces", name: "Chocolates Premium", desc: "Milka, Lindt, Ferrero Rocher" },
  { category: "doces", name: "Balas e Chicletes", desc: "Halls, Mentos, Trident" },
  { category: "doces", name: "Sobremesas Rápidas", desc: "Alfajores, pães de mel e brownies" },
  
  { category: "saudaveis", name: "Barrinhas de Proteína", desc: "Whey, Quest, Bold Snacks" },
  { category: "saudaveis", name: "Sucos Naturais", desc: "Sem adição de açúcares" },
  { category: "saudaveis", name: "Snacks Veganos", desc: "Chips de batata doce, raízes" },
  
  { category: "conveniencia", name: "Itens de Higiene", desc: "Escova de dente, desodorante, absorvente" },
  { category: "conveniencia", name: "Básicos da Despensa", desc: "Café, macarrão instantâneo, temperos" },
  { category: "conveniencia", name: "Gelo e Carvão", desc: "Para não faltar no seu churrasco" },
];

const generateMockProducts = (mixName: string) => {
  const placeholderImages = [
    "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=500&q=80",
    "https://images.unsplash.com/photo-1610873167013-2dd675d30ef4?w=500&q=80",
    "https://images.unsplash.com/photo-1599599810769-bcde5a160d32?w=500&q=80",
    "https://images.unsplash.com/photo-1548811579-017fc2a799fd?w=500&q=80",
    "https://images.unsplash.com/photo-1541592102781-cbb9f1807ce5?w=500&q=80",
    "https://images.unsplash.com/photo-1582293041079-7814c2b12047?w=500&q=80",
  ];
  
  return Array.from({ length: 6 }).map((_, i) => ({
    id: i,
    name: `${mixName} ${["Premium", "Tradicional", "Especial", "Zero", "Light", "Clássico"][i]}`,
    price: `R$ ${(Math.random() * 25 + 5).toFixed(2).replace('.', ',')}`,
    image: placeholderImages[(mixName.length + i) % placeholderImages.length]
  }));
};

export default function FullProductMix() {
  const [activeCategory, setActiveCategory] = useState("bebidas");
  const [selectedMix, setSelectedMix] = useState<{name: string, desc: string} | null>(null);

  return (
    <section className="py-24 bg-neutral-50 relative border-t border-neutral-100 min-h-screen">
      <div className="container mx-auto px-4 md:px-6">
        
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-brand font-semibold tracking-wider uppercase text-sm">Diversidade</h2>
          <h3 className="text-4xl md:text-5xl font-bold text-neutral-900 leading-tight">
            Descubra nosso mix completo
          </h3>
          <p className="text-lg text-neutral-600">
            Muito além do básico. Uma curadoria de produtos que salva o seu dia a dia.
          </p>
        </div>

        {/* Categoria Tags / Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
                activeCategory === cat.id 
                  ? "bg-brand text-white shadow-lg shadow-brand/30 scale-105" 
                  : "bg-white text-neutral-600 border border-neutral-200 hover:border-brand/40 hover:text-brand"
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {mix
            .filter((item) => item.category === activeCategory)
            .map((item, index) => (
              <div 
                key={index}
                onClick={() => setSelectedMix(item)}
                className="bg-white p-6 rounded-3xl border border-neutral-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group cursor-pointer flex flex-col h-full"
              >
                <div className="w-12 h-12 rounded-2xl bg-brand/5 flex items-center justify-center text-brand mb-4 group-hover:bg-brand group-hover:text-white transition-colors">
                  <Package className="w-6 h-6" />
                </div>
                <h4 className="text-xl font-bold text-neutral-900 mb-2">{item.name}</h4>
                <p className="text-neutral-500 text-sm leading-relaxed flex-1">{item.desc}</p>
                <div className="mt-4 pt-4 border-t border-neutral-50 text-brand text-sm font-semibold flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  Ver Produtos <ShoppingBag className="w-4 h-4" />
                </div>
              </div>
          ))}
        </div>

      </div>

      {/* Modal de Produtos */}
      {selectedMix && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-neutral-900/40 backdrop-blur-sm transition-opacity" 
            onClick={() => setSelectedMix(null)} 
          />
          
          <div className="relative bg-white rounded-3xl shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-300">
            {/* Header Modal */}
            <div className="flex items-start justify-between p-6 md:p-8 border-b border-neutral-100 bg-white z-10 sticky top-0">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand/10 text-brand text-xs font-semibold uppercase tracking-wider mb-3">
                  <ShoppingBag className="w-3.5 h-3.5" /> Mix de Produtos
                </div>
                <h3 className="text-2xl md:text-3xl font-bold text-neutral-900">{selectedMix.name}</h3>
                <p className="text-neutral-500 mt-1">{selectedMix.desc}</p>
              </div>
              <button 
                onClick={() => setSelectedMix(null)} 
                className="p-2.5 rounded-full bg-neutral-100 hover:bg-neutral-200 text-neutral-700 transition-colors"
                aria-label="Fechar"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            {/* Corpo Modal */}
            <div className="p-6 md:p-8 overflow-y-auto bg-neutral-50/50 flex-1">
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
                {generateMockProducts(selectedMix.name).map((prod) => (
                  <div key={prod.id} className="bg-white rounded-2xl border border-neutral-100 overflow-hidden hover:shadow-lg transition-all group flex flex-col">
                    <div className="aspect-[4/3] relative bg-neutral-100 overflow-hidden">
                      <img 
                        src={prod.image} 
                        alt={prod.name} 
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                      />
                    </div>
                    <div className="p-4 md:p-5 flex flex-col flex-1">
                      <h5 className="font-semibold text-neutral-900 line-clamp-2 mb-2 flex-1">{prod.name}</h5>
                      <div className="text-brand font-bold text-lg">{prod.price}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
