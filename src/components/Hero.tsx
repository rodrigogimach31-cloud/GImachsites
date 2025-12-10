import { ArrowRight, Instagram, Facebook, Linkedin } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 py-20 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-900 to-black"></div>

      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-amber-500 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-amber-600 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto text-center">
        <div className="flex justify-center gap-6 mb-8">
          <Instagram className="w-8 h-8 text-amber-400" />
          <Facebook className="w-8 h-8 text-amber-400" />
          <Linkedin className="w-8 h-8 text-amber-400" />
        </div>

        <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
          Transforme Suas Redes Sociais em
          <span className="block text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-amber-600">
            Máquinas de Vendas
          </span>
        </h1>

        <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto">
          A Makii Agência gerencia suas redes sociais com estratégias comprovadas que aumentam engajamento, autoridade e conversões.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a
            href="#contato"
            className="group px-8 py-4 bg-gradient-to-r from-amber-500 to-amber-600 text-black font-bold rounded-full hover:from-amber-600 hover:to-amber-700 transition-all duration-300 flex items-center gap-2 shadow-2xl shadow-amber-500/50"
          >
            Solicitar Orçamento
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </a>

          <a
            href="https://wa.me/5592981686606"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-4 border-2 border-amber-500 text-amber-400 font-bold rounded-full hover:bg-amber-500 hover:text-black transition-all duration-300"
          >
            Falar no WhatsApp
          </a>
        </div>

        <div className="mt-16 grid grid-cols-3 gap-8 max-w-2xl mx-auto">
          <div>
            <p className="text-4xl font-bold text-amber-400">+150</p>
            <p className="text-gray-400 mt-2">Clientes Ativos</p>
          </div>
          <div>
            <p className="text-4xl font-bold text-amber-400">+500</p>
            <p className="text-gray-400 mt-2">Campanhas</p>
          </div>
          <div>
            <p className="text-4xl font-bold text-amber-400">4.9★</p>
            <p className="text-gray-400 mt-2">Avaliação</p>
          </div>
        </div>
      </div>
    </section>
  );
}
