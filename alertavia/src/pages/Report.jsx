import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Camera, MapPin, CheckCircle, ArrowLeft } from 'lucide-react';
import Navbar from '../components/Navbar';
import BottomNav from '../components/BottomNav';
import Card from '../components/Card';
import Input from '../components/Input';
import Textarea from '../components/Textarea';
import Select from '../components/Select';
import Button from '../components/Button';
import { useAuth } from '../utils/AuthContext';
import { addProblem, PROBLEM_TYPES } from '../utils/problemsData';

const Report = () => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    type: 'buraco',
    address: '',
    location: { lat: -23.5505, lng: -46.6333 },
  });
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    // Get user's current location
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setFormData(prev => ({
            ...prev,
            location: {
              lat: position.coords.latitude,
              lng: position.coords.longitude,
            },
          }));
        },
        (error) => {
          console.error('Error getting location:', error);
        }
      );
    }
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    // Simulate API call
    setTimeout(() => {
      const newProblem = {
        ...formData,
        userId: user.id,
        userName: user.name,
        image: image,
      };
      
      addProblem(newProblem);
      setLoading(false);
      setSuccess(true);

      // Redirect after 2 seconds
      setTimeout(() => {
        navigate('/feed');
      }, 2000);
    }, 1500);
  };

  if (success) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="flex items-center justify-center h-[calc(100vh-4rem)]">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="text-center"
          >
            <div className="bg-green-100 rounded-full p-6 inline-block mb-4">
              <CheckCircle className="text-green-600" size={64} />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              Problema Registrado!
            </h2>
            <p className="text-gray-600">
              Obrigado por contribuir para uma cidade melhor.
            </p>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-20 md:pb-0">
      <Navbar />
      
      <div className="max-w-3xl mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Button
            variant="ghost"
            className="mb-4"
            onClick={() => navigate('/map')}
          >
            <ArrowLeft size={20} />
            Voltar ao Mapa
          </Button>

          <Card>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">
              Reportar Problema
            </h1>
            <p className="text-gray-600 mb-6">
              Ajude a melhorar a mobilidade urbana da sua cidade
            </p>

            <form onSubmit={handleSubmit} className="space-y-6">
              <Input
                label="Título do Problema"
                name="title"
                placeholder="Ex: Buraco grande na Av. Principal"
                value={formData.title}
                onChange={handleChange}
                required
              />

              <Textarea
                label="Descrição"
                name="description"
                placeholder="Descreva o problema em detalhes..."
                value={formData.description}
                onChange={handleChange}
                rows={4}
                required
              />

              <Select
                label="Tipo de Problema"
                name="type"
                value={formData.type}
                onChange={handleChange}
                options={PROBLEM_TYPES.map(type => ({
                  value: type.id,
                  label: type.label,
                }))}
              />

              <Input
                label="Endereço"
                name="address"
                placeholder="Ex: Rua das Flores, 123 - Centro"
                icon={MapPin}
                value={formData.address}
                onChange={handleChange}
                required
              />

              {/* Image Upload */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Foto (opcional)
                </label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-primary-500 transition-colors">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    className="hidden"
                    id="image-upload"
                  />
                  <label
                    htmlFor="image-upload"
                    className="cursor-pointer flex flex-col items-center"
                  >
                    {image ? (
                      <img
                        src={image}
                        alt="Preview"
                        className="max-h-48 rounded-lg mb-2"
                      />
                    ) : (
                      <>
                        <Camera className="text-gray-400 mb-2" size={48} />
                        <span className="text-gray-600">
                          Clique para adicionar uma foto
                        </span>
                      </>
                    )}
                  </label>
                </div>
              </div>

              {/* Location Info */}
              <div className="bg-blue-50 rounded-lg p-4">
                <p className="text-sm text-blue-800 flex items-center gap-2">
                  <MapPin size={16} />
                  Localização: {formData.location.lat.toFixed(4)}, {formData.location.lng.toFixed(4)}
                </p>
              </div>

              <div className="flex gap-4">
                <Button
                  type="button"
                  variant="secondary"
                  className="flex-1"
                  onClick={() => navigate('/map')}
                >
                  Cancelar
                </Button>
                <Button
                  type="submit"
                  variant="primary"
                  className="flex-1"
                  loading={loading}
                >
                  Enviar Relatório
                </Button>
              </div>
            </form>
          </Card>
        </motion.div>
      </div>

      <BottomNav />
    </div>
  );
};

export default Report;
