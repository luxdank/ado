import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Calendar, ThumbsUp, Filter, TrendingUp } from 'lucide-react';
import Navbar from '../components/Navbar';
import BottomNav from '../components/BottomNav';
import Card from '../components/Card';
import Badge from '../components/Badge';
import Button from '../components/Button';
import { getProblems, updateProblem, PROBLEM_TYPES, PROBLEM_STATUS } from '../utils/problemsData';
import { useAuth } from '../utils/AuthContext';

const Feed = () => {
  const [problems, setProblems] = useState([]);
  const [filter, setFilter] = useState('all');
  const [sortBy, setSortBy] = useState('recent');
  const [showFilters, setShowFilters] = useState(false);
  const { user } = useAuth();

  useEffect(() => {
    loadProblems();
  }, []);

  const loadProblems = () => {
    setProblems(getProblems());
  };

  const handleLike = (problemId) => {
    const problem = problems.find(p => p.id === problemId);
    if (!problem) return;

    const likes = problem.likes || [];
    const hasLiked = likes.includes(user.id);

    const updatedLikes = hasLiked
      ? likes.filter(id => id !== user.id)
      : [...likes, user.id];

    updateProblem(problemId, { likes: updatedLikes });
    loadProblems();
  };

  // Filter problems
  let filteredProblems = problems;
  if (filter !== 'all') {
    filteredProblems = problems.filter(p => p.type === filter);
  }

  // Sort problems
  if (sortBy === 'recent') {
    filteredProblems = [...filteredProblems].sort((a, b) => 
      new Date(b.createdAt) - new Date(a.createdAt)
    );
  } else if (sortBy === 'popular') {
    filteredProblems = [...filteredProblems].sort((a, b) => 
      (b.likes?.length || 0) - (a.likes?.length || 0)
    );
  }

  const getProblemTypeInfo = (typeId) => {
    return PROBLEM_TYPES.find(t => t.id === typeId) || PROBLEM_TYPES[0];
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
          <div className="flex justify-between items-center mb-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Feed de Alertas</h1>
              <p className="text-gray-600 mt-1">
                {filteredProblems.length} alerta{filteredProblems.length !== 1 ? 's' : ''} encontrado{filteredProblems.length !== 1 ? 's' : ''}
              </p>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowFilters(!showFilters)}
            >
              <Filter size={18} />
              Filtros
            </Button>
          </div>

          {/* Filters */}
          {showFilters && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="mb-6"
            >
              <Card>
                <h3 className="font-bold text-gray-900 mb-4">Filtrar por tipo</h3>
                <div className="flex flex-wrap gap-2 mb-4">
                  <Button
                    variant={filter === 'all' ? 'primary' : 'ghost'}
                    size="sm"
                    onClick={() => setFilter('all')}
                  >
                    Todos
                  </Button>
                  {PROBLEM_TYPES.map((type) => (
                    <Button
                      key={type.id}
                      variant={filter === type.id ? 'primary' : 'ghost'}
                      size="sm"
                      onClick={() => setFilter(type.id)}
                    >
                      {type.label}
                    </Button>
                  ))}
                </div>

                <h3 className="font-bold text-gray-900 mb-4">Ordenar por</h3>
                <div className="flex gap-2">
                  <Button
                    variant={sortBy === 'recent' ? 'primary' : 'ghost'}
                    size="sm"
                    onClick={() => setSortBy('recent')}
                  >
                    Mais recentes
                  </Button>
                  <Button
                    variant={sortBy === 'popular' ? 'primary' : 'ghost'}
                    size="sm"
                    onClick={() => setSortBy('popular')}
                  >
                    <TrendingUp size={16} />
                    Mais relevantes
                  </Button>
                </div>
              </Card>
            </motion.div>
          )}

          {/* Feed */}
          <div className="space-y-4">
            {filteredProblems.length === 0 ? (
              <Card>
                <div className="text-center py-12">
                  <MapPin className="mx-auto text-gray-300 mb-4" size={64} />
                  <p className="text-gray-500">
                    Nenhum alerta encontrado com os filtros selecionados.
                  </p>
                </div>
              </Card>
            ) : (
              filteredProblems.map((problem) => {
                const typeInfo = getProblemTypeInfo(problem.type);
                const likes = problem.likes || [];
                const hasLiked = likes.includes(user.id);

                return (
                  <motion.div
                    key={problem.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    whileHover={{ y: -2 }}
                  >
                    <Card hover>
                      <div className="flex gap-4">
                        {/* Image */}
                        {problem.image && (
                          <div className="flex-shrink-0">
                            <img
                              src={problem.image}
                              alt={problem.title}
                              className="w-24 h-24 object-cover rounded-lg"
                            />
                          </div>
                        )}

                        {/* Content */}
                        <div className="flex-1 min-w-0">
                          <div className="flex justify-between items-start mb-2">
                            <h3 className="font-bold text-gray-900 text-lg">
                              {problem.title}
                            </h3>
                            <Badge
                              variant={
                                problem.status === 'resolved' ? 'success' :
                                problem.status === 'in_progress' ? 'primary' : 'warning'
                              }
                            >
                              {PROBLEM_STATUS[problem.status].label}
                            </Badge>
                          </div>

                          <p className="text-gray-600 mb-3 line-clamp-2">
                            {problem.description}
                          </p>

                          <div className="flex flex-wrap gap-2 mb-3">
                            <Badge 
                              variant="primary"
                              style={{ 
                                backgroundColor: typeInfo.color + '20',
                                color: typeInfo.color,
                                border: `1px solid ${typeInfo.color}`
                              }}
                            >
                              {typeInfo.label}
                            </Badge>
                          </div>

                          <div className="flex items-center justify-between text-sm text-gray-500">
                            <div className="flex items-center gap-4">
                              <span className="flex items-center gap-1">
                                <MapPin size={14} />
                                {problem.address}
                              </span>
                              <span className="flex items-center gap-1">
                                <Calendar size={14} />
                                {new Date(problem.createdAt).toLocaleDateString('pt-BR')}
                              </span>
                            </div>

                            {/* Like Button */}
                            <button
                              onClick={() => handleLike(problem.id)}
                              className={`flex items-center gap-1 px-3 py-1 rounded-full transition-colors ${
                                hasLiked
                                  ? 'bg-primary-100 text-primary-600'
                                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                              }`}
                            >
                              <ThumbsUp size={16} fill={hasLiked ? 'currentColor' : 'none'} />
                              <span className="font-medium">{likes.length}</span>
                            </button>
                          </div>

                          <p className="text-xs text-gray-500 mt-2">
                            Reportado por: {problem.userName}
                          </p>
                        </div>
                      </div>
                    </Card>
                  </motion.div>
                );
              })
            )}
          </div>
        </motion.div>
      </div>

      <BottomNav />
    </div>
  );
};

export default Feed;
