import { motion } from 'framer-motion';
import { HelpCircle, PlusCircle, MapPin, Bell, Award, Mail } from 'lucide-react';
import { useState } from 'react';
import Navbar from '../components/Navbar';
import BottomNav from '../components/BottomNav';
import Card from '../components/Card';

const Help = () => {
  const [openFaq, setOpenFaq] = useState(null);

  const faqs = [
    {
      question: 'Como reportar um problema?',
      answer: 'Clique no botão "Novo Registro" na barra inferior, preencha o formulário com as informações do problema, adicione uma foto (opcional) e envie. Sua localização será capturada automaticamente.',
    },
    {
      question: 'Posso acompanhar o status do meu alerta?',
      answer: 'Sim! Acesse seu perfil para ver todos os alertas que você reportou e acompanhar o status de cada um (Pendente, Em Andamento ou Resolvido).',
    },
    {
      question: 'Como funcionam as notificações?',
      answer: 'Você pode configurar notificações para receber alertas sobre problemas próximos à sua localização ou atualizações sobre os problemas que você reportou. Acesse Opções > Notificações para configurar.',
    },
    {
      question: 'O que são as conquistas?',
      answer: 'As conquistas são badges que você ganha ao contribuir com a plataforma. Quanto mais problemas você reportar e quanto mais eles forem resolvidos, mais conquistas você desbloqueia!',
    },
    {
      question: 'Como funciona o sistema de relevância?',
      answer: 'Outros usuários podem confirmar a existência de um problema clicando no botão de "curtir". Quanto mais confirmações, maior a relevância do alerta, ajudando a priorizar as ações.',
    },
    {
      question: 'Meus dados estão seguros?',
      answer: 'Sim! Levamos a privacidade muito a sério. Seus dados pessoais são protegidos e nunca compartilhados com terceiros sem seu consentimento.',
    },
  ];

  const guides = [
    {
      icon: PlusCircle,
      title: 'Criar um Alerta',
      steps: [
        'Toque em "Novo Registro" na barra inferior',
        'Preencha o título e descrição do problema',
        'Selecione o tipo de problema',
        'Adicione uma foto (opcional)',
        'Confirme o endereço',
        'Envie o alerta',
      ],
      color: 'text-primary-600',
      bgColor: 'bg-primary-100',
    },
    {
      icon: MapPin,
      title: 'Visualizar Alertas no Mapa',
      steps: [
        'Acesse a aba "Feed" ou "Mapa"',
        'Veja os marcadores coloridos por tipo',
        'Toque em um marcador para ver detalhes',
        'Use os filtros para encontrar tipos específicos',
      ],
      color: 'text-blue-600',
      bgColor: 'bg-blue-100',
    },
    {
      icon: Bell,
      title: 'Configurar Notificações',
      steps: [
        'Vá em Opções > Notificações',
        'Ative alertas por região',
        'Escolha os tipos de problema',
        'Defina o raio de distância',
      ],
      color: 'text-green-600',
      bgColor: 'bg-green-100',
    },
    {
      icon: Award,
      title: 'Ganhar Conquistas',
      steps: [
        'Reporte problemas regularmente',
        'Confirme alertas de outros usuários',
        'Acompanhe seus alertas resolvidos',
        'Veja suas conquistas no perfil',
      ],
      color: 'text-purple-600',
      bgColor: 'bg-purple-100',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 pb-20 md:pb-0">
      <Navbar />
      
      <div className="max-w-4xl mx-auto px-4 py-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {/* Header */}
          <div className="text-center mb-8">
            <div className="bg-primary-100 p-4 rounded-full inline-block mb-4">
              <HelpCircle className="text-primary-600" size={48} />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Central de Ajuda</h1>
            <p className="text-gray-600">
              Encontre respostas e aprenda a usar o AlertaVia
            </p>
          </div>

          {/* Quick Guides */}
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Guias Rápidos</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            {guides.map((guide, index) => {
              const Icon = guide.icon;
              return (
                <motion.div
                  key={guide.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card hover>
                    <div className={`${guide.bgColor} p-3 rounded-lg inline-block mb-3`}>
                      <Icon className={guide.color} size={24} />
                    </div>
                    <h3 className="font-bold text-gray-900 mb-3">{guide.title}</h3>
                    <ol className="space-y-2">
                      {guide.steps.map((step, idx) => (
                        <li key={idx} className="text-sm text-gray-600 flex gap-2">
                          <span className="font-bold text-primary-600">{idx + 1}.</span>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ol>
                  </Card>
                </motion.div>
              );
            })}
          </div>

          {/* FAQ Section */}
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Perguntas Frequentes</h2>
          <div className="space-y-3 mb-8">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <Card
                  hover
                  className="cursor-pointer"
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                >
                  <div className="flex justify-between items-start">
                    <h3 className="font-bold text-gray-900 flex-1">{faq.question}</h3>
                    <motion.div
                      animate={{ rotate: openFaq === index ? 180 : 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <svg
                        className="w-5 h-5 text-gray-500"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M19 9l-7 7-7-7"
                        />
                      </svg>
                    </motion.div>
                  </div>
                  {openFaq === index && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="mt-3 pt-3 border-t border-gray-200"
                    >
                      <p className="text-gray-600">{faq.answer}</p>
                    </motion.div>
                  )}
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Contact Support */}
          <Card>
            <div className="text-center">
              <div className="bg-primary-100 p-4 rounded-full inline-block mb-4">
                <Mail className="text-primary-600" size={32} />
              </div>
              <h2 className="text-xl font-bold text-gray-900 mb-2">
                Ainda precisa de ajuda?
              </h2>
              <p className="text-gray-600 mb-4">
                Nossa equipe está pronta para ajudar você
              </p>
              <a
                href="mailto:suporte@alertavia.com.br"
                className="inline-block bg-primary-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-primary-700 transition-colors"
              >
                Entrar em Contato
              </a>
            </div>
          </Card>
        </motion.div>
      </div>

      <BottomNav />
    </div>
  );
};

export default Help;
