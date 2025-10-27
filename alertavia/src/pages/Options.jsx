import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Bell, HelpCircle, Info, ChevronRight, User, Moon, Sun } from 'lucide-react';
import { useState } from 'react';
import Navbar from '../components/Navbar';
import BottomNav from '../components/BottomNav';
import Card from '../components/Card';
import { useAuth } from '../utils/AuthContext';

const Options = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [darkMode, setDarkMode] = useState(false);

  const menuItems = [
    {
      icon: User,
      label: 'Meu Perfil',
      description: 'Ver histórico e conquistas',
      path: '/profile',
      color: 'text-primary-600',
      bgColor: 'bg-primary-100',
    },
    {
      icon: Bell,
      label: 'Notificações',
      description: 'Configurar alertas e avisos',
      path: '/notifications',
      color: 'text-blue-600',
      bgColor: 'bg-blue-100',
    },
    {
      icon: HelpCircle,
      label: 'Ajuda',
      description: 'Guia de uso e suporte',
      path: '/help',
      color: 'text-green-600',
      bgColor: 'bg-green-100',
    },
    {
      icon: Info,
      label: 'Sobre Nós',
      description: 'Conheça o AlertaVia',
      path: '/about',
      color: 'text-purple-600',
      bgColor: 'bg-purple-100',
    },
  ];

  const handleToggleDarkMode = () => {
    setDarkMode(!darkMode);
    // TODO: Implement dark mode functionality
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20 md:pb-0">
      <Navbar />
      
      <div className="max-w-4xl mx-auto px-4 py-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {/* Header */}
          <h1 className="text-3xl font-bold text-gray-900 mb-6">Opções</h1>

          {/* User Info Card */}
          <Card className="mb-6">
            <div className="flex items-center gap-4">
              <img
                src={user?.avatar}
                alt={user?.name}
                className="w-16 h-16 rounded-full border-4 border-primary-100"
              />
              <div className="flex-1">
                <h2 className="text-xl font-bold text-gray-900">{user?.name}</h2>
                <p className="text-gray-600">{user?.email}</p>
              </div>
            </div>
          </Card>

          {/* Menu Items */}
          <div className="space-y-3 mb-6">
            {menuItems.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.path}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card
                    hover
                    className="cursor-pointer"
                    onClick={() => navigate(item.path)}
                  >
                    <div className="flex items-center gap-4">
                      <div className={`${item.bgColor} p-3 rounded-lg`}>
                        <Icon className={item.color} size={24} />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-bold text-gray-900">{item.label}</h3>
                        <p className="text-sm text-gray-600">{item.description}</p>
                      </div>
                      <ChevronRight className="text-gray-400" size={20} />
                    </div>
                  </Card>
                </motion.div>
              );
            })}
          </div>

          {/* Dark Mode Toggle */}
          <Card>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="bg-gray-100 p-3 rounded-lg">
                  {darkMode ? (
                    <Moon className="text-gray-600" size={24} />
                  ) : (
                    <Sun className="text-yellow-600" size={24} />
                  )}
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">Modo Escuro</h3>
                  <p className="text-sm text-gray-600">
                    {darkMode ? 'Ativado' : 'Desativado'}
                  </p>
                </div>
              </div>
              <button
                onClick={handleToggleDarkMode}
                className={`relative inline-flex h-8 w-14 items-center rounded-full transition-colors ${
                  darkMode ? 'bg-primary-600' : 'bg-gray-300'
                }`}
              >
                <span
                  className={`inline-block h-6 w-6 transform rounded-full bg-white transition-transform ${
                    darkMode ? 'translate-x-7' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
          </Card>

          {/* App Version */}
          <p className="text-center text-gray-500 text-sm mt-8">
            AlertaVia v1.0.0
          </p>
        </motion.div>
      </div>

      <BottomNav />
    </div>
  );
};

export default Options;
