import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FullProductMix from "@/components/FullProductMix";
import FadeIn from "@/components/FadeIn";

export const metadata = {
  title: 'Produtos | BuyBye Jardim Camburi',
  description: 'Conheça nosso mix completo de produtos. Bebidas, snacks, opções fit e conveniência.',
};

export default function ProdutosPage() {
  return (
    <div className="min-h-screen flex flex-col font-[family-name:var(--font-geist-sans)] selection:bg-brand selection:text-white">
      <Header />
      
      <main className="flex-1 bg-neutral-50 pt-12 pb-24">
        <div className="container mx-auto px-4 md:px-6 mb-8 mt-12 flex justify-center">
            <div className="inline-flex items-center rounded-full border border-secondary/30 bg-secondary/10 px-4 py-2 text-sm font-medium text-secondary-hover mb-4">
                <span className="flex h-2 w-2 rounded-full bg-secondary mr-2 animate-pulse"></span>
                Loja Autônoma Jardim Camburi
            </div>
        </div>
        
        <FadeIn direction="up">
          <FullProductMix />
        </FadeIn>
      </main>
      
      <Footer />
    </div>
  );
}
