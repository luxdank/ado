// Dados simulados de problemas de mobilidade urbana
export const PROBLEM_TYPES = [
  { id: 'buraco', label: 'Buraco na via', color: '#ef4444', icon: 'AlertTriangle' },
  { id: 'iluminacao', label: 'Iluminação deficiente', color: '#f59e0b', icon: 'Lightbulb' },
  { id: 'semaforo', label: 'Semáforo quebrado', color: '#eab308', icon: 'TrafficCone' },
  { id: 'calcada', label: 'Calçada irregular', color: '#8b5cf6', icon: 'Construction' },
  { id: 'sinalizacao', label: 'Sinalização danificada', color: '#06b6d4', icon: 'SignpostBig' },
  { id: 'lixo', label: 'Acúmulo de lixo', color: '#84cc16', icon: 'Trash2' },
  { id: 'outros', label: 'Outros', color: '#6b7280', icon: 'MoreHorizontal' },
];

export const PROBLEM_STATUS = {
  pending: { label: 'Pendente', color: 'bg-yellow-100 text-yellow-800' },
  in_progress: { label: 'Em andamento', color: 'bg-blue-100 text-blue-800' },
  resolved: { label: 'Resolvido', color: 'bg-green-100 text-green-800' },
};

// Função para obter problemas do localStorage
export const getProblems = () => {
  const stored = localStorage.getItem('problems');
  if (stored) {
    return JSON.parse(stored);
  }
  
  // Dados iniciais de exemplo
  const initialProblems = [
    {
      id: '1',
      title: 'Buraco grande na Av. Principal',
      description: 'Buraco profundo causando acidentes',
      type: 'buraco',
      status: 'pending',
      location: { lat: -23.5505, lng: -46.6333 },
      address: 'Av. Principal, 1234 - Centro',
      userId: '1',
      userName: 'João Silva',
      createdAt: new Date('2024-10-20').toISOString(),
      image: null,
    },
    {
      id: '2',
      title: 'Semáforo não funciona',
      description: 'Semáforo apagado há 3 dias',
      type: 'semaforo',
      status: 'in_progress',
      location: { lat: -23.5515, lng: -46.6343 },
      address: 'Rua das Flores, 567 - Jardim',
      userId: '2',
      userName: 'Maria Santos',
      createdAt: new Date('2024-10-22').toISOString(),
      image: null,
    },
    {
      id: '3',
      title: 'Calçada quebrada',
      description: 'Calçada com buracos e desnível',
      type: 'calcada',
      status: 'resolved',
      location: { lat: -23.5525, lng: -46.6353 },
      address: 'Rua do Comércio, 890 - Vila Nova',
      userId: '1',
      userName: 'João Silva',
      createdAt: new Date('2024-10-18').toISOString(),
      resolvedAt: new Date('2024-10-25').toISOString(),
      image: null,
    },
  ];
  
  localStorage.setItem('problems', JSON.stringify(initialProblems));
  return initialProblems;
};

// Função para salvar problemas no localStorage
export const saveProblems = (problems) => {
  localStorage.setItem('problems', JSON.stringify(problems));
};

// Função para adicionar novo problema
export const addProblem = (problem) => {
  const problems = getProblems();
  const newProblem = {
    ...problem,
    id: Date.now().toString(),
    createdAt: new Date().toISOString(),
    status: 'pending',
  };
  problems.push(newProblem);
  saveProblems(problems);
  return newProblem;
};

// Função para atualizar problema
export const updateProblem = (id, updates) => {
  const problems = getProblems();
  const index = problems.findIndex(p => p.id === id);
  if (index !== -1) {
    problems[index] = { ...problems[index], ...updates };
    if (updates.status === 'resolved' && !problems[index].resolvedAt) {
      problems[index].resolvedAt = new Date().toISOString();
    }
    saveProblems(problems);
    return problems[index];
  }
  return null;
};

// Função para deletar problema
export const deleteProblem = (id) => {
  const problems = getProblems();
  const filtered = problems.filter(p => p.id !== id);
  saveProblems(filtered);
  return filtered;
};
