import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { Plus, Navigation } from 'lucide-react';
import { motion } from 'framer-motion';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import Navbar from '../components/Navbar';
import Button from '../components/Button';
import Badge from '../components/Badge';
import { getProblems, PROBLEM_TYPES, PROBLEM_STATUS } from '../utils/problemsData';

// Fix Leaflet default marker icon issue
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const Map = () => {
  const [problems, setProblems] = useState([]);
  const [center, setCenter] = useState([-23.5505, -46.6333]); // São Paulo
  const navigate = useNavigate();

  useEffect(() => {
    setProblems(getProblems());
  }, []);

  const getProblemTypeInfo = (typeId) => {
    return PROBLEM_TYPES.find(t => t.id === typeId) || PROBLEM_TYPES[0];
  };

  const createCustomIcon = (color) => {
    return L.divIcon({
      className: 'custom-marker',
      html: `
        <div style="
          background-color: ${color};
          width: 30px;
          height: 30px;
          border-radius: 50% 50% 50% 0;
          transform: rotate(-45deg);
          border: 3px solid white;
          box-shadow: 0 2px 8px rgba(0,0,0,0.3);
        "></div>
      `,
      iconSize: [30, 30],
      iconAnchor: [15, 30],
      popupAnchor: [0, -30],
    });
  };

  const handleLocateMe = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setCenter([position.coords.latitude, position.coords.longitude]);
        },
        (error) => {
          console.error('Error getting location:', error);
        }
      );
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="relative h-[calc(100vh-4rem)]">
        {/* Map */}
        <MapContainer
          center={center}
          zoom={13}
          className="h-full w-full"
          key={center.join(',')}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          
          {problems.map((problem) => {
            const typeInfo = getProblemTypeInfo(problem.type);
            return (
              <Marker
                key={problem.id}
                position={[problem.location.lat, problem.location.lng]}
                icon={createCustomIcon(typeInfo.color)}
              >
                <Popup>
                  <div className="p-2 min-w-[200px]">
                    <h3 className="font-bold text-gray-900 mb-2">{problem.title}</h3>
                    <p className="text-sm text-gray-600 mb-2">{problem.description}</p>
                    <div className="flex flex-wrap gap-2 mb-2">
                      <Badge variant="primary">{typeInfo.label}</Badge>
                      <Badge 
                        variant={
                          problem.status === 'resolved' ? 'success' :
                          problem.status === 'in_progress' ? 'primary' : 'warning'
                        }
                      >
                        {PROBLEM_STATUS[problem.status].label}
                      </Badge>
                    </div>
                    <p className="text-xs text-gray-500">
                      Reportado por: {problem.userName}
                    </p>
                    <p className="text-xs text-gray-500">
                      {new Date(problem.createdAt).toLocaleDateString('pt-BR')}
                    </p>
                  </div>
                </Popup>
              </Marker>
            );
          })}
        </MapContainer>

        {/* Floating Action Buttons */}
        <div className="absolute bottom-6 right-6 flex flex-col gap-3 z-[1000]">
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button
              variant="secondary"
              className="rounded-full w-14 h-14 shadow-lg"
              onClick={handleLocateMe}
            >
              <Navigation size={24} />
            </Button>
          </motion.div>
          
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button
              variant="primary"
              className="rounded-full w-14 h-14 shadow-lg"
              onClick={() => navigate('/report')}
            >
              <Plus size={28} />
            </Button>
          </motion.div>
        </div>

        {/* Legend */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="absolute top-6 left-6 bg-white rounded-lg shadow-lg p-4 z-[1000] max-w-xs"
        >
          <h3 className="font-bold text-gray-900 mb-3">Legenda</h3>
          <div className="space-y-2">
            {PROBLEM_TYPES.slice(0, 6).map((type) => (
              <div key={type.id} className="flex items-center gap-2">
                <div
                  className="w-4 h-4 rounded-full border-2 border-white shadow"
                  style={{ backgroundColor: type.color }}
                />
                <span className="text-sm text-gray-700">{type.label}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Map;
