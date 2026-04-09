import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FadeIn from "@/components/FadeIn";

export const metadata = {
  title: 'Políticas de Privacidade | BuyBye Jardim Camburi',
  description: 'Entenda como tratamos seus dados na loja autônoma BuyBye Jardim Camburi.',
};

export default function PrivacidadePage() {
  return (
    <div className="min-h-screen flex flex-col font-[family-name:var(--font-geist-sans)] selection:bg-brand selection:text-white">
      <Header />
      
      <main className="flex-1 bg-neutral-50 pt-32 pb-24">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <FadeIn direction="up">
            <h1 className="text-4xl md:text-5xl font-bold text-neutral-900 mb-8">Políticas de Privacidade</h1>
            <div className="prose prose-neutral max-w-none text-neutral-600 leading-relaxed space-y-6">
              <p>Última atualização: {new Date().toLocaleDateString('pt-BR')}</p>
              
              <section>
                <h2 className="text-2xl font-semibold text-neutral-900 mt-8 mb-4">1. Coleta de Dados</h2>
                <p>A privacidade dos nossos clientes é fundamental. Para oferecer a experiência de loja autônoma, coletamos os seguintes dados através do App BuyBye:</p>
                <ul className="list-disc pl-6 space-y-2 mt-4">
                  <li><strong>Informações Pessoais:</strong> Nome, CPF, e-mail, telefone (na criação da conta).</li>
                  <li><strong>Informações de Pagamento:</strong> Dados de cartão de crédito (processados de forma segura por gateways parceiros, não armazenados diretamente por nós).</li>
                  <li><strong>Informações de Uso:</strong> Histórico de compras, horários de acesso à loja.</li>
                  <li><strong>Monitoramento de Segurança:</strong> Câmeras de segurança registram imagens 24 horas no interior e exterior da unidade Jardim Camburi para prevenção de perdas e segurança dos usuários.</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-neutral-900 mt-8 mb-4">2. Uso das Informações</h2>
                <p>Suas informações são utilizadas exclusivamente para:</p>
                <ul className="list-disc pl-6 space-y-2 mt-4">
                  <li>Permitir o acesso ao estabelecimento físico.</li>
                  <li>Processar pagamentos e compras dos produtos escolhidos.</li>
                  <li>Enviar recibos de compras e comunicados importantes.</li>
                  <li>Prevenir fraudes e manter a segurança da loja física.</li>
                  <li>Aprimorar o mix de produtos com base nas preferências coletivas.</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-neutral-900 mt-8 mb-4">3. Compartilhamento de Dados</h2>
                <p>A BuyBye não vende ou aluga seus dados pessoais. Compartilhamos informações apenas com serviços terceirizados essenciais para a operação (como gateways de pagamento e provedores de nuvem) e quando exigido por lei ou autoridades.</p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-neutral-900 mt-8 mb-4">4. Segurança</h2>
                <p>Adotamos medidas técnicas e organizacionais padronizadas pelo setor para proteger seus dados pessoais contra acesso, alteração ou destruição não autorizada.</p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-neutral-900 mt-8 mb-4">5. Seus Direitos (LGPD)</h2>
                <p>Em conformidade com a LGPD (Lei Geral de Proteção de Dados), você tem direito a solicitar o acesso, correção, anonimização ou exclusão dos seus dados pessoais. A exclusão de determinados dados impossibilitará o acesso à loja autônoma.</p>
              </section>
              
              <section>
                <h2 className="text-2xl font-semibold text-neutral-900 mt-8 mb-4">6. Contato para Dúvidas</h2>
                <p>Para exercer seus direitos ou esclarecer dúvidas sobre esta política, entre em contato via aplicativo na aba de "Suporte" ou "Perfil".</p>
              </section>
            </div>
          </FadeIn>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}
