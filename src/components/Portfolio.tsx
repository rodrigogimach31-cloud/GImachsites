import { ExternalLink } from 'lucide-react';

const portfolioItems = [
  {
    client: 'Café Aroma',
    category: 'Gastronomia',
    description: 'Aumento de 340% no engajamento em 3 meses com estratégia de conteúdo gastronômico.',
    results: '+12k seguidores',
    image: 'https://images.pexels.com/photos/2074130/pexels-photo-2074130.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    client: 'FitStudio',
    category: 'Fitness',
    description: 'Gestão completa de redes sociais com foco em conversão de leads para planos de treino.',
    results: '+200 matrículas',
    image: 'https://images.pexels.com/photos/1552242/pexels-photo-1552242.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    client: 'Boutique Elegance',
    category: 'Moda',
    description: 'Criação de identidade visual e estratégia de conteúdo para e-commerce de moda.',
    results: '450% ROI',
    image: 'https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    client: 'Tech Solutions',
    category: 'Tecnologia',
    description: 'Posicionamento de marca B2B no LinkedIn com conteúdo técnico e cases de sucesso.',
    results: '+5k conexões',
    image: 'https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    client: 'BelaVida Estética',
    category: 'Beleza',
    description: 'Campanhas de Stories e Reels que geraram filas de espera para procedimentos.',
    results: '+180 agendamentos',
    image: 'https://images.pexels.com/photos/3985321/pexels-photo-3985321.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    client: 'Imóveis Prime',
    category: 'Imobiliária',
    description: 'Estratégia de conteúdo que posicionou a marca como referência em imóveis de alto padrão.',
    results: '23 vendas',
    image: 'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=800'
  }
];

export default function Portfolio() {
  return (
    <section className="py-24 px-6 bg-gradient-to-b from-gray-900 to-black">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Projetos que <span className="text-amber-400">Geraram Resultados</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Conheça alguns dos cases de sucesso que transformaram a presença digital de nossos clientes.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {portfolioItems.map((item, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-2xl bg-gray-900 border border-gray-800 hover:border-amber-500/50 transition-all duration-300"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.client}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"></div>

                <div className="absolute top-4 right-4">
                  <span className="px-3 py-1 bg-amber-500 text-black text-sm font-bold rounded-full">
                    {item.category}
                  </span>
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-2xl font-bold">{item.client}</h3>
                  <ExternalLink className="w-5 h-5 text-amber-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>

                <p className="text-gray-400 mb-4 leading-relaxed">{item.description}</p>

                <div className="pt-4 border-t border-gray-800">
                  <p className="text-amber-400 font-bold">{item.results}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
