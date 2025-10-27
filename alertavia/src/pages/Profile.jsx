import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { User, Mail, Award, Calendar, MapPin } from 'lucide-react';
import Navbar from '../components/Navbar';
import Card from '../components/Card';
import Badge from '../components/Badge';
import { useAuth } from '../utils/AuthContext';
import { getProblems, PROBLEM_TYPES, PROBLEM_STATUS } from '../utils/problemsData';

const Profile = () => {
  const { user } = useAuth();
  const [userProblems, setUserProblems] = useState([]);

  useEffect(() => {
    const allProblems = getProblems();
    const filtered = allProblems.filter(p => p.userId === user.id);
    setUserProblems(filtered);
  }, [user.id]);

  const stats = {
    total: userProblems.length,
    pending: userProblems.filter(p => p.status === 'pending').length,
    inProgress: userProblems.filter(p => p.status === 'in_progress').length,
    resolved: userProblems.filter(p => p.status === 'resolved').length,
  };

  const getGamificationLevel = () => {
    const total = stats.total;
    if (total >= 20) return { title: 'Guardião da Mobilidade', color: 'text-purple-600', icon: '🏆' };
    if (total >= 10) return { title: 'Cidadão Ativo', color: 'text-blue-600', icon: '⭐' };
    if (total >= 5) return { title: 'Colaborador', color: 'text-green-600', icon: '✨' };
    return { title: 'Iniciante', color: 'text-gray-600', icon: '🌱' };
  };

  const level = getGamificationLevel();

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-6xl mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-3xl font-bold text-gray-900 mb-8">
            Meu Perfil
          </h1>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Profile Info */}
            <div className="lg:col-span-1">
              <Card>
                <div className="text-center">
                  <img
                    src={user.avatar}
                    alt={user.name}
                    className="w-24 h-24 rounded-full mx-auto mb-4 border-4 border-primary-100"
                  />
                  <h2 className="text-xl font-bold text-gray-900 mb-1">
                    {user.name}
                  </h2>
                  <p className="text-gray-600 mb-4 flex items-center justify-center gap-2">
                    <Mail size={16} />
                    {user.email}
                  </p>

                  {/* Gamification Badge */}
                  <div className="bg-gradient-to-r from-primary-50 to-purple-50 rounded-lg p-4 mb-4">
                    <div className="text-4xl mb-2">{level.icon}</div>
                    <p className={`font-bold text-lg ${level.color}`}>
                      {level.title}
                    </p>
                  </div>

                  {/* Stats */}
                  <div className="grid grid-cols-2 gap-4 mt-6">
                    <div className="bg-gray-50 rounded-lg p-3">
                      <p className="text-2xl font-bold text-primary-600">
                        {stats.total}
                      </p>
                      <p className="text-xs text-gray-600">Reportados</p>
                    </div>
                    <div className="bg-gray-50 rounded-lg p-3">
                      <p className="text-2xl font-bold text-green-600">
                        {stats.resolved}
                      </p>
                      <p className="text-xs text-gray-600">Resolvidos</p>
                    </div>
                  </div>
                </div>
              </Card>

              {/* Achievements */}
              <Card className="mt-6">
                <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <Award className="text-warning-500" size={20} />
                  Conquistas
                </h3>
                <div className="space-y-3">
                  <div className={`flex items-center gap-3 ${stats.total >= 1 ? 'opacity-100' : 'opacity-30'}`}>
                    <div className="text-2xl">🎯</div>
                    <div>
                      <p className="font-medium text-sm">Primeiro Passo</p>
                      <p className="text-xs text-gray-500">Reportou seu primeiro problema</p>
                    </div>
                  </div>
                  <div className={`flex items-center gap-3 ${stats.total >= 5 ? 'opacity-100' : 'opacity-30'}`}>
                    <div className="text-2xl">🌟</div>
                    <div>
                      <p className="font-medium text-sm">Engajado</p>
                      <p className="text-xs text-gray-500">Reportou 5 problemas</p>
                    </div>
                  </div>
                  <div className={`flex items-center gap-3 ${stats.total >= 10 ? 'opacity-100' : 'opacity-30'}`}>
                    <div className="text-2xl">🏅</div>
                    <div>
                      <p className="font-medium text-sm">Cidadão Exemplar</p>
                      <p className="text-xs text-gray-500">Reportou 10 problemas</p>
                    </div>
                  </div>
                  <div className={`flex items-center gap-3 ${stats.resolved >= 5 ? 'opacity-100' : 'opacity-30'}`}>
                    <div className="text-2xl">✅</div>
                    <div>
                      <p className="font-medium text-sm">Solucionador</p>
                      <p className="text-xs text-gray-500">5 problemas resolvidos</p>
                    </div>
                  </div>
                </div>
              </Card>
            </div>

            {/* Problems History */}
            <div className="lg:col-span-2">
              <Card>
                <h3 className="text-xl font-bold text-gray-900 mb-6">
                  Histórico de Problemas Reportados
                </h3>

                {userProblems.length === 0 ? (
                  <div className="text-center py-12">
                    <MapPin className="mx-auto text-gray-300 mb-4" size={64} />
                    <p className="text-gray-500">
                      Você ainda não reportou nenhum problema.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {userProblems.map((problem) => {
                      const typeInfo = PROBLEM_TYPES.find(t => t.id === problem.type);
                      return (
                        <motion.div
                          key={problem.id}
                          whileHover={{ x: 4 }}
                          className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
                        >
                          <div className="flex justify-between items-start mb-2">
                            <h4 className="font-bold text-gray-900">
                              {problem.title}
                            </h4>
                            <Badge
                              variant={
                                problem.status === 'resolved' ? 'success' :
                                problem.status === 'in_progress' ? 'primary' : 'warning'
                              }
                            >
                              {PROBLEM_STATUS[problem.status].label}
                            </Badge>
                          </div>
                          
                          <p className="text-sm text-gray-600 mb-3">
                            {problem.description}
                          </p>

                          <div className="flex flex-wrap gap-2 mb-2">
                            <Badge variant="primary">{typeInfo?.label}</Badge>
                          </div>

                          <div className="flex items-center gap-4 text-xs text-gray-500">
                            <span className="flex items-center gap-1">
                              <MapPin size={14} />
                              {problem.address}
                            </span>
                            <span className="flex items-center gap-1">
                              <Calendar size={14} />
                              {new Date(problem.createdAt).toLocaleDateString('pt-BR')}
                            </span>
                          </div>

                          {problem.resolvedAt && (
                            <div className="mt-2 text-xs text-green-600 flex items-center gap-1">
                              ✓ Resolvido em {new Date(problem.resolvedAt).toLocaleDateString('pt-BR')}
                            </div>
                          )}
                        </motion.div>
                      );
                    })}
                  </div>
                )}
              </Card>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Profile;
