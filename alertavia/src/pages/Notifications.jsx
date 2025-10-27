import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { Bell, MapPin, Save } from 'lucide-react';
import Navbar from '../components/Navbar';
import BottomNav from '../components/BottomNav';
import Card from '../components/Card';
import Button from '../components/Button';
import { PROBLEM_TYPES } from '../utils/problemsData';

const Notifications = () => {
  const [settings, setSettings] = useState({
    enabled: true,
    nearbyAlerts: true,
    myAlerts: true,
    distance: 5,
    types: PROBLEM_TYPES.map(t => t.id),
  });
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    // Load settings from localStorage
    const stored = localStorage.getItem('notificationSettings');
    if (stored) {
      setSettings(JSON.parse(stored));
    }
  }, []);

  const handleToggle = (key) => {
    setSettings(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const handleTypeToggle = (typeId) => {
    setSettings(prev => ({
      ...prev,
      types: prev.types.includes(typeId)
        ? prev.types.filter(id => id !== typeId)
        : [...prev.types, typeId],
    }));
  };

  const handleDistanceChange = (e) => {
    setSettings(prev => ({ ...prev, distance: parseInt(e.target.value) }));
  };

  const handleSave = () => {
    localStorage.setItem('notificationSettings', JSON.stringify(settings));
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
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
          <div className="mb-6">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Notificações</h1>
            <p className="text-gray-600">
              Configure como você deseja receber alertas
            </p>
          </div>

          {/* Main Toggle */}
          <Card className="mb-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="bg-primary-100 p-3 rounded-lg">
                  <Bell className="text-primary-600" size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">Ativar Notificações</h3>
                  <p className="text-sm text-gray-600">
                    Receber alertas no aplicativo
                  </p>
                </div>
              </div>
              <button
                onClick={() => handleToggle('enabled')}
                className={`relative inline-flex h-8 w-14 items-center rounded-full transition-colors ${
                  settings.enabled ? 'bg-primary-600' : 'bg-gray-300'
                }`}
              >
                <span
                  className={`inline-block h-6 w-6 transform rounded-full bg-white transition-transform ${
                    settings.enabled ? 'translate-x-7' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
          </Card>

          {/* Notification Types */}
          {settings.enabled && (
            <>
              <Card className="mb-4">
                <h3 className="font-bold text-gray-900 mb-4">Tipos de Notificação</h3>
                
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-gray-900">Alertas Próximos</p>
                      <p className="text-sm text-gray-600">
                        Novos problemas reportados na sua região
                      </p>
                    </div>
                    <button
                      onClick={() => handleToggle('nearbyAlerts')}
                      className={`relative inline-flex h-8 w-14 items-center rounded-full transition-colors ${
                        settings.nearbyAlerts ? 'bg-primary-600' : 'bg-gray-300'
                      }`}
                    >
                      <span
                        className={`inline-block h-6 w-6 transform rounded-full bg-white transition-transform ${
                          settings.nearbyAlerts ? 'translate-x-7' : 'translate-x-1'
                        }`}
                      />
                    </button>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-gray-900">Meus Alertas</p>
                      <p className="text-sm text-gray-600">
                        Atualizações sobre problemas que você reportou
                      </p>
                    </div>
                    <button
                      onClick={() => handleToggle('myAlerts')}
                      className={`relative inline-flex h-8 w-14 items-center rounded-full transition-colors ${
                        settings.myAlerts ? 'bg-primary-600' : 'bg-gray-300'
                      }`}
                    >
                      <span
                        className={`inline-block h-6 w-6 transform rounded-full bg-white transition-transform ${
                          settings.myAlerts ? 'translate-x-7' : 'translate-x-1'
                        }`}
                      />
                    </button>
                  </div>
                </div>
              </Card>

              {/* Distance Settings */}
              {settings.nearbyAlerts && (
                <Card className="mb-4">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="bg-blue-100 p-2 rounded-lg">
                      <MapPin className="text-blue-600" size={20} />
                    </div>
                    <h3 className="font-bold text-gray-900">Raio de Distância</h3>
                  </div>
                  
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between mb-2">
                        <span className="text-sm text-gray-600">Distância</span>
                        <span className="text-sm font-bold text-primary-600">
                          {settings.distance} km
                        </span>
                      </div>
                      <input
                        type="range"
                        min="1"
                        max="20"
                        value={settings.distance}
                        onChange={handleDistanceChange}
                        className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-primary-600"
                      />
                      <div className="flex justify-between text-xs text-gray-500 mt-1">
                        <span>1 km</span>
                        <span>20 km</span>
                      </div>
                    </div>
                  </div>
                </Card>
              )}

              {/* Problem Types */}
              {settings.nearbyAlerts && (
                <Card className="mb-4">
                  <h3 className="font-bold text-gray-900 mb-4">
                    Tipos de Problema
                  </h3>
                  <p className="text-sm text-gray-600 mb-4">
                    Selecione os tipos de problema que você deseja ser notificado
                  </p>
                  
                  <div className="space-y-2">
                    {PROBLEM_TYPES.map((type) => (
                      <label
                        key={type.id}
                        className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 cursor-pointer"
                      >
                        <input
                          type="checkbox"
                          checked={settings.types.includes(type.id)}
                          onChange={() => handleTypeToggle(type.id)}
                          className="w-5 h-5 text-primary-600 rounded focus:ring-primary-500"
                        />
                        <div className="flex items-center gap-2 flex-1">
                          <div
                            className="w-4 h-4 rounded-full"
                            style={{ backgroundColor: type.color }}
                          />
                          <span className="text-gray-900">{type.label}</span>
                        </div>
                      </label>
                    ))}
                  </div>
                </Card>
              )}

              {/* Save Button */}
              <Button
                variant="primary"
                size="lg"
                className="w-full"
                onClick={handleSave}
              >
                <Save size={20} />
                {saved ? 'Configurações Salvas!' : 'Salvar Configurações'}
              </Button>

              {saved && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-4 p-3 bg-green-50 border border-green-200 rounded-lg text-green-700 text-center"
                >
                  ✓ Suas preferências foram salvas com sucesso!
                </motion.div>
              )}
            </>
          )}

          {!settings.enabled && (
            <Card>
              <div className="text-center py-8">
                <Bell className="mx-auto text-gray-300 mb-4" size={64} />
                <p className="text-gray-500">
                  Ative as notificações para receber alertas
                </p>
              </div>
            </Card>
          )}
        </motion.div>
      </div>

      <BottomNav />
    </div>
  );
};

export default Notifications;
