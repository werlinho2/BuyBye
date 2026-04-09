import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HowItWorks from "@/components/HowItWorks";
import VideoGuide from "@/components/VideoGuide";
import FadeIn from "@/components/FadeIn";

export const metadata = {
  title: 'Como Funciona | BuyBye Jardim Camburi',
  description: 'Entenda como é fácil comprar na primeira loja 100% autônoma de Jardim Camburi.',
};

export default function ComoFuncionaPage() {
  return (
    <div className="min-h-screen flex flex-col font-[family-name:var(--font-geist-sans)] selection:bg-brand selection:text-white">
      <Header />
      
      <main className="flex-1">
        <FadeIn direction="up">
          <HowItWorks />
        </FadeIn>
        
        <FadeIn direction="up">
          <VideoGuide />
        </FadeIn>
      </main>
      
      <Footer />
    </div>
  );
}
