import { TrendingUp, Target, Users, Zap } from 'lucide-react';

const benefits = [
  {
    icon: TrendingUp,
    title: 'Aumento de Visibilidade',
    description: 'Estratégias personalizadas que colocam sua marca na frente do público certo, aumentando alcance e reconhecimento.'
  },
  {
    icon: Target,
    title: 'Conteúdo Estratégico',
    description: 'Criamos conteúdo relevante e impactante que converte seguidores em clientes reais para o seu negócio.'
  },
  {
    icon: Users,
    title: 'Engajamento Real',
    description: 'Construímos comunidades engajadas em torno da sua marca, gerando relacionamentos duradouros.'
  },
  {
    icon: Zap,
    title: 'Resultados Rápidos',
    description: 'Implementação ágil e monitoramento contínuo para entregar resultados mensuráveis desde o primeiro mês.'
  }
];

export default function Benefits() {
  return (
    <section className="py-24 px-6 bg-gradient-to-b from-black to-gray-900">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Por Que Escolher a <span className="text-amber-400">Makii?</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Transformamos sua presença digital com estratégias que entregam resultados reais e mensuráveis.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="group p-8 bg-gray-900/50 backdrop-blur border border-gray-800 rounded-2xl hover:border-amber-500/50 transition-all duration-300 hover:-translate-y-2"
            >
              <div className="w-14 h-14 bg-gradient-to-br from-amber-500 to-amber-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <benefit.icon className="w-7 h-7 text-black" />
              </div>
              <h3 className="text-xl font-bold mb-3">{benefit.title}</h3>
              <p className="text-gray-400 leading-relaxed">{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
