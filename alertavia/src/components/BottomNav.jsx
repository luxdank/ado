import { Link, useLocation } from 'react-router-dom';
import { PlusCircle, Newspaper, Settings, Info } from 'lucide-react';
import { motion } from 'framer-motion';

const BottomNav = () => {
  const location = useLocation();

  const navItems = [
    { path: '/report', label: 'Novo Registro', icon: PlusCircle },
    { path: '/feed', label: 'Feed', icon: Newspaper },
    { path: '/options', label: 'Opções', icon: Settings },
    { path: '/about', label: 'Sobre Nós', icon: Info },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg z-50 md:hidden">
      <div className="flex justify-around items-center h-16">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.path);
          
          return (
            <Link
              key={item.path}
              to={item.path}
              className="flex-1 flex flex-col items-center justify-center h-full relative"
            >
              <motion.div
                whileTap={{ scale: 0.9 }}
                className={`flex flex-col items-center ${
                  active ? 'text-primary-600' : 'text-gray-500'
                }`}
              >
                <Icon size={24} strokeWidth={active ? 2.5 : 2} />
                <span className={`text-xs mt-1 font-medium ${
                  active ? 'text-primary-600' : 'text-gray-600'
                }`}>
                  {item.label}
                </span>
              </motion.div>
              
              {active && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute top-0 left-0 right-0 h-1 bg-primary-600 rounded-b-full"
                  initial={false}
                  transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                />
              )}
            </Link>
          );
        })}
      </div>
    </nav>
  );
};

export default BottomNav;
