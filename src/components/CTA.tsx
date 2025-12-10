import { ArrowRight, MessageCircle, Mail, Phone } from 'lucide-react';

export default function CTA() {
  return (
    <section id="contato" className="py-24 px-6 bg-gradient-to-b from-black to-gray-900">
      <div className="max-w-4xl mx-auto">
        <div className="relative p-12 md:p-16 bg-gradient-to-br from-amber-500 to-amber-600 rounded-3xl overflow-hidden">
          <div className="absolute inset-0 bg-black/10"></div>

          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-black/10 rounded-full blur-3xl"></div>

          <div className="relative z-10 text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-black mb-6">
              Pronto Para Transformar Suas Redes Sociais?
            </h2>

            <p className="text-xl text-black/80 mb-10 max-w-2xl mx-auto">
              Solicite um orçamento personalizado e descubra como podemos acelerar o crescimento do seu negócio no digital.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
              <a
                href="https://wa.me/5592981686606?text=Olá! Gostaria de solicitar um orçamento para gestão de redes sociais."
                target="_blank"
                rel="noopener noreferrer"
                className="group px-8 py-4 bg-black text-amber-400 font-bold rounded-full hover:bg-gray-900 transition-all duration-300 flex items-center gap-2 shadow-2xl"
              >
                <MessageCircle className="w-5 h-5" />
                Falar no WhatsApp
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>

            <div className="grid md:grid-cols-3 gap-6 text-black/90">
              <div className="flex items-center justify-center gap-2">
                <Phone className="w-5 h-5" />
                <span className="font-semibold">(+55 92) 8168-6606</span>
              </div>
              <div className="flex items-center justify-center gap-2">
                <Mail className="w-5 h-5" />
                <span className="font-semibold">contato@makii.com.br</span>
              </div>
              <div className="flex items-center justify-center gap-2">
                <MessageCircle className="w-5 h-5" />
                <span className="font-semibold">Resposta em 24h</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 text-center">
          <p className="text-gray-400 mb-6">Não perca mais tempo com estratégias que não funcionam</p>
          <div className="flex flex-wrap justify-center gap-4 text-sm text-gray-500">
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 bg-green-400 rounded-full"></span>
              Sem contratos longos
            </span>
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 bg-green-400 rounded-full"></span>
              Resultados mensuráveis
            </span>
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 bg-green-400 rounded-full"></span>
              Atendimento personalizado
            </span>
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 bg-green-400 rounded-full"></span>
              Suporte contínuo
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
