import { Instagram, Facebook, Linkedin, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-black border-t border-gray-900 py-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-2xl font-bold mb-4 text-amber-400">Makii</h3>
            <p className="text-gray-400 mb-4">
              Agência especializada em gestão de redes sociais e marketing digital.
            </p>
            <div className="flex gap-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gray-900 rounded-full flex items-center justify-center hover:bg-amber-500 transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gray-900 rounded-full flex items-center justify-center hover:bg-amber-500 transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gray-900 rounded-full flex items-center justify-center hover:bg-amber-500 transition-colors"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-bold mb-4 text-white">Serviços</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-amber-400 transition-colors">Gestão de Redes Sociais</a></li>
              <li><a href="#" className="hover:text-amber-400 transition-colors">Criação de Conteúdo</a></li>
              <li><a href="#" className="hover:text-amber-400 transition-colors">Estratégias Digitais</a></li>
              <li><a href="#" className="hover:text-amber-400 transition-colors">Produção de Vídeos</a></li>
              <li><a href="#" className="hover:text-amber-400 transition-colors">Consultoria</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4 text-white">Empresa</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-amber-400 transition-colors">Sobre Nós</a></li>
              <li><a href="#" className="hover:text-amber-400 transition-colors">Portfólio</a></li>
              <li><a href="#" className="hover:text-amber-400 transition-colors">Blog</a></li>
              <li><a href="#" className="hover:text-amber-400 transition-colors">Cases de Sucesso</a></li>
              <li><a href="#" className="hover:text-amber-400 transition-colors">Carreiras</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4 text-white">Contato</h4>
            <ul className="space-y-3 text-gray-400">
              <li className="flex items-start gap-2">
                <Phone className="w-5 h-5 text-amber-400 mt-0.5 flex-shrink-0" />
                <span>(+55 92) 8168-6606</span>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="w-5 h-5 text-amber-400 mt-0.5 flex-shrink-0" />
                <span>contato@makii.com.br</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-5 h-5 text-amber-400 mt-0.5 flex-shrink-0" />
                <span>Manaus - AM, Brasil</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-gray-900 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
          <p>&copy; 2024 Makii Agência e Publicidade. Todos os direitos reservados.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-amber-400 transition-colors">Política de Privacidade</a>
            <a href="#" className="hover:text-amber-400 transition-colors">Termos de Uso</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
