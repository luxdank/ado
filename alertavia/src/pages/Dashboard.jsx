import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { AlertCircle, CheckCircle, Clock, TrendingUp } from 'lucide-react';
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import Card from '../components/Card';
import Badge from '../components/Badge';
import Button from '../components/Button';
import { getProblems, updateProblem, PROBLEM_TYPES, PROBLEM_STATUS } from '../utils/problemsData';

const Dashboard = () => {
  const [problems, setProblems] = useState([]);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    loadProblems();
  }, []);

  const loadProblems = () => {
    setProblems(getProblems());
  };

  const handleStatusChange = (problemId, newStatus) => {
    updateProblem(problemId, { status: newStatus });
    loadProblems();
  };

  // Statistics
  const stats = {
    total: problems.length,
    pending: problems.filter(p => p.status === 'pending').length,
    inProgress: problems.filter(p => p.status === 'in_progress').length,
    resolved: problems.filter(p => p.status === 'resolved').length,
  };

  // Data for charts
  const typeData = PROBLEM_TYPES.map(type => ({
    name: type.label,
    value: problems.filter(p => p.type === type.id).length,
    color: type.color,
  })).filter(item => item.value > 0);

  const statusData = [
    { name: 'Pendente', value: stats.pending, color: '#fbbf24' },
    { name: 'Em Andamento', value: stats.inProgress, color: '#3b82f6' },
    { name: 'Resolvido', value: stats.resolved, color: '#10b981' },
  ].filter(item => item.value > 0);

  const filteredProblems = filter === 'all' 
    ? problems 
    : problems.filter(p => p.status === filter);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="flex">
        <Sidebar />
        
        <main className="flex-1 p-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="text-3xl font-bold text-gray-900 mb-8">
              Painel Administrativo
            </h1>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <Card hover>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-600 text-sm mb-1">Total</p>
                    <p className="text-3xl font-bold text-gray-900">{stats.total}</p>
                  </div>
                  <div className="bg-primary-100 p-3 rounded-lg">
                    <TrendingUp className="text-primary-600" size={24} />
                  </div>
                </div>
              </Card>

              <Card hover>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-600 text-sm mb-1">Pendentes</p>
                    <p className="text-3xl font-bold text-warning-600">{stats.pending}</p>
                  </div>
                  <div className="bg-warning-100 p-3 rounded-lg">
                    <AlertCircle className="text-warning-600" size={24} />
                  </div>
                </div>
              </Card>

              <Card hover>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-600 text-sm mb-1">Em Andamento</p>
                    <p className="text-3xl font-bold text-primary-600">{stats.inProgress}</p>
                  </div>
                  <div className="bg-primary-100 p-3 rounded-lg">
                    <Clock className="text-primary-600" size={24} />
                  </div>
                </div>
              </Card>

              <Card hover>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-600 text-sm mb-1">Resolvidos</p>
                    <p className="text-3xl font-bold text-green-600">{stats.resolved}</p>
                  </div>
                  <div className="bg-green-100 p-3 rounded-lg">
                    <CheckCircle className="text-green-600" size={24} />
                  </div>
                </div>
              </Card>
            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
              <Card>
                <h2 className="text-xl font-bold text-gray-900 mb-4">
                  Problemas por Tipo
                </h2>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={typeData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" angle={-45} textAnchor="end" height={100} />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="value" fill="#3b82f6">
                      {typeData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </Card>

              <Card>
                <h2 className="text-xl font-bold text-gray-900 mb-4">
                  Status dos Problemas
                </h2>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={statusData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {statusData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </Card>
            </div>

            {/* Problems Table */}
            <Card>
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-gray-900">
                  Problemas Reportados
                </h2>
                <div className="flex gap-2">
                  <Button
                    variant={filter === 'all' ? 'primary' : 'ghost'}
                    size="sm"
                    onClick={() => setFilter('all')}
                  >
                    Todos
                  </Button>
                  <Button
                    variant={filter === 'pending' ? 'warning' : 'ghost'}
                    size="sm"
                    onClick={() => setFilter('pending')}
                  >
                    Pendentes
                  </Button>
                  <Button
                    variant={filter === 'in_progress' ? 'primary' : 'ghost'}
                    size="sm"
                    onClick={() => setFilter('in_progress')}
                  >
                    Em Andamento
                  </Button>
                  <Button
                    variant={filter === 'resolved' ? 'primary' : 'ghost'}
                    size="sm"
                    onClick={() => setFilter('resolved')}
                  >
                    Resolvidos
                  </Button>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Título
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Tipo
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Status
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Reportado por
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Data
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Ações
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {filteredProblems.map((problem) => {
                      const typeInfo = PROBLEM_TYPES.find(t => t.id === problem.type);
                      return (
                        <tr key={problem.id} className="hover:bg-gray-50">
                          <td className="px-4 py-4 whitespace-nowrap">
                            <div className="text-sm font-medium text-gray-900">
                              {problem.title}
                            </div>
                            <div className="text-sm text-gray-500">
                              {problem.address}
                            </div>
                          </td>
                          <td className="px-4 py-4 whitespace-nowrap">
                            <Badge variant="primary">{typeInfo?.label}</Badge>
                          </td>
                          <td className="px-4 py-4 whitespace-nowrap">
                            <Badge
                              variant={
                                problem.status === 'resolved' ? 'success' :
                                problem.status === 'in_progress' ? 'primary' : 'warning'
                              }
                            >
                              {PROBLEM_STATUS[problem.status].label}
                            </Badge>
                          </td>
                          <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-900">
                            {problem.userName}
                          </td>
                          <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-500">
                            {new Date(problem.createdAt).toLocaleDateString('pt-BR')}
                          </td>
                          <td className="px-4 py-4 whitespace-nowrap text-sm">
                            <select
                              value={problem.status}
                              onChange={(e) => handleStatusChange(problem.id, e.target.value)}
                              className="px-2 py-1 border border-gray-300 rounded-md text-sm"
                            >
                              <option value="pending">Pendente</option>
                              <option value="in_progress">Em Andamento</option>
                              <option value="resolved">Resolvido</option>
                            </select>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </Card>
          </motion.div>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
