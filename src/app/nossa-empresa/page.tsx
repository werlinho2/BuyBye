import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FadeIn from "@/components/FadeIn";

export const metadata = {
  title: 'Nossa Empresa | BuyBye Jardim Camburi',
  description: 'Conheça mais sobre a BuyBye, a primeira loja 100% autônoma que está revolucionando o varejo.',
};

export default function NossaEmpresaPage() {
  return (
    <div className="min-h-screen flex flex-col font-[family-name:var(--font-geist-sans)] selection:bg-brand selection:text-white">
      <Header />
      
      <main className="flex-1 bg-neutral-50 pt-32 pb-24">
        <FadeIn direction="up">
          <div className="container mx-auto px-4 md:px-6 max-w-4xl">
            <h1 className="text-4xl md:text-5xl font-bold text-neutral-900 mb-6">A Nossa Empresa</h1>
            <p className="text-xl text-neutral-600 mb-8 leading-relaxed">
              Aqui na BuyBye nossa missão é oferecer praticidade e tecnologia. Somos a primeira loja autônoma do Espírito Santo.
            </p>
            {/* Adicione o conteúdo real da empresa posteriormente */}
            <div className="bg-white p-8 rounded-3xl border border-neutral-100 shadow-sm">
                <h2 className="text-2xl font-bold text-neutral-900 mb-4">Sobre a Unidade Jardim Camburi</h2>
                <p className="text-neutral-600 leading-relaxed">
                    Localizada em um dos bairros mais movimentados e modernos de Vitória, nossa unidade oferece um mix completo de conveniência, funcionando 24 horas por dia para você. 
                    Baixe o aplicativo, libere a porta, escaneie seus produtos e pague sem falar com ninguém. É simples, rápido e seguro.
                </p>
            </div>
          </div>
        </FadeIn>
      </main>
      
      <Footer />
    </div>
  );
}
