import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FadeIn from "@/components/FadeIn";

export const metadata = {
  title: 'Termos de Uso | BuyBye Jardim Camburi',
  description: 'Termos de uso e condições para utilização da loja autônoma BuyBye Jardim Camburi.',
};

export default function TermosPage() {
  return (
    <div className="min-h-screen flex flex-col font-[family-name:var(--font-geist-sans)] selection:bg-brand selection:text-white">
      <Header />
      
      <main className="flex-1 bg-neutral-50 pt-32 pb-24">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <FadeIn direction="up">
            <h1 className="text-4xl md:text-5xl font-bold text-neutral-900 mb-8">Termos de Uso</h1>
            <div className="prose prose-neutral max-w-none text-neutral-600 leading-relaxed space-y-6">
              <p>Última atualização: {new Date().toLocaleDateString('pt-BR')}</p>
              
              <section>
                <h2 className="text-2xl font-semibold text-neutral-900 mt-8 mb-4">1. Aceitação dos Termos</h2>
                <p>Ao acessar e utilizar a loja autônoma BuyBye Jardim Camburi e seu aplicativo, você concorda em cumprir e ser regido por estes Termos de Uso. Se você não concordar com qualquer parte destes termos, não deverá utilizar nossos serviços.</p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-neutral-900 mt-8 mb-4">2. Como Funciona a Loja Autônoma</h2>
                <p>A BuyBye Jardim Camburi é uma loja sem atendentes físicos. O acesso, escolha de produtos e pagamento são realizados exclusivamente através do nosso aplicativo oficial.</p>
                <ul className="list-disc pl-6 space-y-2 mt-4">
                  <li>O download e cadastro no app são obrigatórios para entrada na loja.</li>
                  <li>O usuário é responsável por escanear corretamente os códigos de barra dos produtos que deseja levar.</li>
                  <li>O pagamento deve ser concluído no aplicativo antes de deixar o estabelecimento.</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-neutral-900 mt-8 mb-4">3. Responsabilidades do Usuário</h2>
                <p>Você é responsável por manter a confidencialidade das informações da sua conta e senha. Além disso, concorda em:</p>
                <ul className="list-disc pl-6 space-y-2 mt-4">
                  <li>Não permitir a entrada de terceiros não cadastrados (carona fiscal).</li>
                  <li>Zelar pelos equipamentos e estrutura da loja.</li>
                  <li>Apenas retirar produtos das prateleiras que pretende adquirir ou devolvê-los no mesmo lugar caso desista.</li>
                  <li>Pagar por todos os itens retirados.</li>
                </ul>
                <p className="mt-4 text-sm font-medium">A loja possui monitoramento por câmeras 24 horas. Qualquer infração ou furto será tratado de acordo com a lei vigente.</p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-neutral-900 mt-8 mb-4">4. Pagamentos e Reembolsos</h2>
                <p>Os pagamentos são processados virtualmente via cartão de crédito ou Pix cadastrados. Em caso de cobrança indevida, defeito no produto ou problemas no sistema, o cliente deve entrar em contato com o suporte através do aplicativo em até 48 horas para análise e estorno.</p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-neutral-900 mt-8 mb-4">5. Modificações dos Termos</h2>
                <p>A BuyBye reserva-se o direito de atualizar ou modificar estes Termos de Uso a qualquer momento, sem aviso prévio. O uso continuado após quaisquer alterações constitui aceitação dos novos termos.</p>
              </section>
              
              <section>
                <h2 className="text-2xl font-semibold text-neutral-900 mt-8 mb-4">6. Contato</h2>
                <p>Dúvidas sobre estes termos podem ser encaminhadas pelo canal de atendimento disponível no App BuyBye.</p>
              </section>
            </div>
          </FadeIn>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}
