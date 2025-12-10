import { Instagram, PenTool, BarChart3, Video, Calendar, MessageCircle } from 'lucide-react';

const services = [
  {
    icon: Instagram,
    title: 'Gestão Completa de Redes Sociais',
    description: 'Gerenciamos todas as suas redes sociais de forma estratégica e profissional, garantindo presença consistente e engajamento contínuo.',
    features: ['Planejamento estratégico', 'Publicações diárias', 'Monitoramento 24/7', 'Relatórios mensais']
  },
  {
    icon: PenTool,
    title: 'Criação de Conteúdo Premium',
    description: 'Produzimos conteúdo visual e textual de alta qualidade que representa a essência da sua marca e atrai seu público ideal.',
    features: ['Design gráfico profissional', 'Copywriting persuasivo', 'Identidade visual', 'Stories e Reels']
  },
  {
    icon: BarChart3,
    title: 'Estratégias de Crescimento',
    description: 'Desenvolvemos e implementamos estratégias personalizadas baseadas em dados para acelerar o crescimento da sua marca.',
    features: ['Análise de concorrência', 'Definição de personas', 'Funil de vendas', 'Otimização contínua']
  },
  {
    icon: Video,
    title: 'Produção de Vídeos',
    description: 'Criamos vídeos curtos e impactantes que capturam atenção e geram conversões nas redes sociais.',
    features: ['Roteirização', 'Edição profissional', 'Motion graphics', 'Legendas e efeitos']
  },
  {
    icon: Calendar,
    title: 'Planejamento Editorial',
    description: 'Desenvolvemos calendários editoriais estratégicos alinhados com seus objetivos de negócio e datas importantes.',
    features: ['Calendário mensal', 'Aprovação prévia', 'Datas comemorativas', 'Campanhas sazonais']
  },
  {
    icon: MessageCircle,
    title: 'Gestão de Comunidade',
    description: 'Respondemos comentários e mensagens, construindo relacionamentos genuínos com seu público.',
    features: ['Respostas rápidas', 'Atendimento humanizado', 'Moderação', 'Fidelização de clientes']
  }
];

export default function Services() {
  return (
    <section className="py-24 px-6 bg-gray-900">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Nossos <span className="text-amber-400">Serviços</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Soluções completas em gestão de redes sociais para alavancar seu negócio no digital.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="group p-8 bg-black/50 backdrop-blur border border-gray-800 rounded-2xl hover:border-amber-500/50 transition-all duration-300"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-amber-500/20 to-amber-600/20 border border-amber-500/30 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <service.icon className="w-8 h-8 text-amber-400" />
              </div>

              <h3 className="text-2xl font-bold mb-3">{service.title}</h3>
              <p className="text-gray-400 mb-6 leading-relaxed">{service.description}</p>

              <ul className="space-y-2">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center text-sm text-gray-500">
                    <span className="w-1.5 h-1.5 bg-amber-400 rounded-full mr-2"></span>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
