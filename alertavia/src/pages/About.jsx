import { motion } from 'framer-motion';
import { MapPin, Target, Users, Heart, Shield, Zap } from 'lucide-react';
import Navbar from '../components/Navbar';
import BottomNav from '../components/BottomNav';
import Card from '../components/Card';

const About = () => {
  const features = [
    {
      icon: Target,
      title: 'Nossa Missão',
      description: 'Promover a mobilidade urbana segura através da colaboração cidadã e tecnologia.',
      color: 'text-primary-600',
      bgColor: 'bg-primary-100',
    },
    {
      icon: Users,
      title: 'Comunidade',
      description: 'Conectamos cidadãos e gestores públicos para resolver problemas urbanos juntos.',
      color: 'text-blue-600',
      bgColor: 'bg-blue-100',
    },
    {
      icon: Shield,
      title: 'Segurança',
      description: 'Seus dados são protegidos e sua privacidade é nossa prioridade.',
      color: 'text-green-600',
      bgColor: 'bg-green-100',
    },
    {
      icon: Zap,
      title: 'Rapidez',
      description: 'Alertas em tempo real para manter você informado sobre sua região.',
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-100',
    },
  ];

  const team = [
    { name: 'Equipe de Desenvolvimento', role: 'Tecnologia e Inovação' },
    { name: 'Equipe de Design', role: 'Experiência do Usuário' },
    { name: 'Equipe de Suporte', role: 'Atendimento ao Cidadão' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 pb-20 md:pb-0">
      <Navbar />
      
      <div className="max-w-4xl mx-auto px-4 py-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {/* Hero Section */}
          <div className="text-center mb-12">
            <div className="bg-primary-600 p-6 rounded-2xl inline-block mb-4">
              <MapPin className="text-white" size={64} />
            </div>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Alerta<span className="text-primary-600">Via</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Sua cidade mais segura começa com um alerta
            </p>
          </div>

          {/* About Section */}
          <Card className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Sobre o Projeto</h2>
            <div className="space-y-4 text-gray-700 leading-relaxed">
              <p>
                O <strong className="text-primary-600">AlertaVia</strong> é uma plataforma colaborativa 
                que permite aos cidadãos reportar problemas de mobilidade urbana e segurança viária 
                em tempo real.
              </p>
              <p>
                Através do nosso aplicativo, você pode registrar buracos, semáforos quebrados, 
                iluminação deficiente, calçadas irregulares e outros problemas que afetam a 
                mobilidade e segurança da sua cidade.
              </p>
              <p>
                Acreditamos que a participação cidadã é fundamental para construir cidades mais 
                seguras e acessíveis para todos. Cada alerta contribui para um mapeamento completo 
                dos problemas urbanos, ajudando gestores públicos a priorizar e resolver as 
                questões mais urgentes.
              </p>
            </div>
          </Card>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card hover>
                    <div className={`${feature.bgColor} p-3 rounded-lg inline-block mb-3`}>
                      <Icon className={feature.color} size={28} />
                    </div>
                    <h3 className="font-bold text-gray-900 mb-2">{feature.title}</h3>
                    <p className="text-gray-600 text-sm">{feature.description}</p>
                  </Card>
                </motion.div>
              );
            })}
          </div>

          {/* Team Section */}
          <Card className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
              <Heart className="text-primary-600" size={28} />
              Nossa Equipe
            </h2>
            <div className="space-y-4">
              {team.map((member, index) => (
                <motion.div
                  key={member.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg"
                >
                  <div className="w-12 h-12 bg-primary-600 rounded-full flex items-center justify-center text-white font-bold text-xl">
                    {member.name.charAt(0)}
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900">{member.name}</h3>
                    <p className="text-sm text-gray-600">{member.role}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </Card>

          {/* Partners Section */}
          <Card>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Parceiros</h2>
            <p className="text-gray-600 mb-4">
              Trabalhamos em parceria com órgãos públicos e organizações da sociedade civil 
              para tornar nossas cidades mais seguras e acessíveis.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <div className="bg-gray-100 px-6 py-3 rounded-lg text-gray-700 font-medium">
                Prefeituras Municipais
              </div>
              <div className="bg-gray-100 px-6 py-3 rounded-lg text-gray-700 font-medium">
                Departamentos de Trânsito
              </div>
              <div className="bg-gray-100 px-6 py-3 rounded-lg text-gray-700 font-medium">
                ONGs de Mobilidade
              </div>
            </div>
          </Card>

          {/* Contact */}
          <div className="text-center mt-8 text-gray-600">
            <p className="mb-2">Entre em contato conosco:</p>
            <a 
              href="mailto:contato@alertavia.com.br" 
              className="text-primary-600 font-medium hover:underline"
            >
              contato@alertavia.com.br
            </a>
          </div>
        </motion.div>
      </div>

      <BottomNav />
    </div>
  );
};

export default About;
