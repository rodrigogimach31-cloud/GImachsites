import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Mariana Silva',
    role: 'CEO - Café Aroma',
    content: 'A Makii transformou completamente nossa presença nas redes sociais. Em apenas 3 meses, nosso engajamento triplicou e as vendas aumentaram significativamente. A equipe é extremamente profissional e criativa.',
    rating: 5,
    image: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=200'
  },
  {
    name: 'Carlos Mendes',
    role: 'Proprietário - FitStudio',
    content: 'Trabalhar com a Makii foi a melhor decisão para meu negócio. Eles não apenas gerenciam nossas redes, mas trazem estratégias que realmente convertem. Conseguimos mais de 200 novas matrículas através das campanhas.',
    rating: 5,
    image: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=200'
  },
  {
    name: 'Ana Paula Costa',
    role: 'Diretora - Boutique Elegance',
    content: 'A qualidade do conteúdo produzido pela Makii é excepcional. Eles entendem profundamente nosso público e criam posts que geram resultados reais. Nosso faturamento online aumentou 450% desde que começamos a parceria.',
    rating: 5,
    image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=200'
  },
  {
    name: 'Roberto Oliveira',
    role: 'Fundador - Tech Solutions',
    content: 'Para uma empresa B2B, encontrar uma agência que entenda LinkedIn é desafiador. A Makii superou expectativas com conteúdo técnico de qualidade que posicionou nossa marca como referência no setor.',
    rating: 5,
    image: 'https://images.pexels.com/photos/1516680/pexels-photo-1516680.jpeg?auto=compress&cs=tinysrgb&w=200'
  },
  {
    name: 'Juliana Ferreira',
    role: 'Gerente - BelaVida Estética',
    content: 'Os resultados foram além das expectativas. A Makii criou campanhas de Stories e Reels que lotaram nossa agenda. O profissionalismo e dedicação da equipe fazem toda a diferença.',
    rating: 5,
    image: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=200'
  },
  {
    name: 'Pedro Santos',
    role: 'Diretor - Imóveis Prime',
    content: 'A estratégia da Makii nos posicionou como referência em imóveis de alto padrão. O conteúdo é sofisticado, profissional e gera leads qualificados. Fechamos 23 vendas diretamente através das redes sociais.',
    rating: 5,
    image: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=200'
  }
];

export default function Testimonials() {
  return (
    <section className="py-24 px-6 bg-black">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            O Que Nossos Clientes <span className="text-amber-400">Dizem</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Confiança construída através de resultados reais e parcerias duradouras.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="relative p-8 bg-gradient-to-br from-gray-900 to-gray-900/50 backdrop-blur border border-gray-800 rounded-2xl hover:border-amber-500/50 transition-all duration-300"
            >
              <Quote className="absolute top-6 right-6 w-12 h-12 text-amber-500/20" />

              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                ))}
              </div>

              <p className="text-gray-300 mb-6 leading-relaxed relative z-10">
                "{testimonial.content}"
              </p>

              <div className="flex items-center gap-4">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-14 h-14 rounded-full object-cover border-2 border-amber-500/50"
                />
                <div>
                  <p className="font-bold text-white">{testimonial.name}</p>
                  <p className="text-sm text-gray-400">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
