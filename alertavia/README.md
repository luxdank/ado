# 🚦 MobiCidadão - AlertaVia

Aplicativo web completo para registro e acompanhamento de problemas de mobilidade urbana.

## 📋 Funcionalidades

### ✅ Implementadas

- **🔐 Autenticação Simulada**
  - Login com qualquer e-mail e senha
  - E-mails com "admin" têm acesso ao painel administrativo
  - Persistência de sessão via localStorage

- **🗺️ Mapa Interativo**
  - Visualização de problemas em mapa (OpenStreetMap/Leaflet)
  - Marcadores coloridos por tipo de problema
  - Popups com informações detalhadas
  - Botão de localização atual
  - Legenda de tipos de problemas

- **📝 Cadastro de Problemas**
  - Formulário completo com validação
  - Upload de foto (opcional)
  - Detecção automática de localização
  - 7 tipos de problemas: buraco, iluminação, semáforo, calçada, sinalização, lixo, outros
  - Feedback visual de sucesso

- **📊 Painel Administrativo** (apenas para admins)
  - Dashboard com estatísticas
  - Gráficos de barras (problemas por tipo)
  - Gráfico de pizza (status dos problemas)
  - Tabela completa de problemas
  - Filtros por status
  - Atualização de status em tempo real
  - Sidebar com navegação

- **👤 Perfil do Usuário**
  - Informações do usuário
  - Estatísticas pessoais
  - Sistema de gamificação com níveis:
    - 🌱 Iniciante (0-4 problemas)
    - ✨ Colaborador (5-9 problemas)
    - ⭐ Cidadão Ativo (10-19 problemas)
    - 🏆 Guardião da Mobilidade (20+ problemas)
  - Conquistas desbloqueáveis
  - Histórico completo de problemas reportados

- **🎨 Design e UX**
  - Interface moderna e responsiva
  - Paleta de cores: Azul (#3B82F6), Amarelo (#FBBF24), Cinza (#F3F4F6)
  - Tipografia: Inter (Google Fonts)
  - Animações suaves com Framer Motion
  - Componentes reutilizáveis
  - Mobile-first approach

## 🛠️ Tecnologias Utilizadas

- **React 18** - Biblioteca JavaScript para interfaces
- **Vite** - Build tool e dev server
- **React Router DOM** - Roteamento
- **Tailwind CSS** - Framework CSS utilitário
- **Framer Motion** - Animações
- **Lucide React** - Ícones
- **Leaflet / React-Leaflet** - Mapas interativos
- **Recharts** - Gráficos e visualizações
- **LocalStorage** - Persistência de dados

## 📁 Estrutura do Projeto

```
alertavia/
├── src/
│   ├── components/       # Componentes reutilizáveis
│   │   ├── Badge.jsx
│   │   ├── Button.jsx
│   │   ├── Card.jsx
│   │   ├── Input.jsx
│   │   ├── Navbar.jsx
│   │   ├── Select.jsx
│   │   ├── Sidebar.jsx
│   │   └── Textarea.jsx
│   ├── pages/           # Páginas da aplicação
│   │   ├── Dashboard.jsx
│   │   ├── Login.jsx
│   │   ├── Map.jsx
│   │   ├── Profile.jsx
│   │   └── Report.jsx
│   ├── utils/           # Utilitários e contextos
│   │   ├── AuthContext.jsx
│   │   └── problemsData.js
│   ├── App.jsx          # Componente principal
│   ├── main.jsx         # Entry point
│   └── index.css        # Estilos globais
├── index.html
├── package.json
├── tailwind.config.js
├── postcss.config.js
└── vite.config.js
```

## 🚀 Como Executar

1. **Instalar dependências:**
   ```bash
   cd alertavia
   npm install
   ```

2. **Executar em modo desenvolvimento:**
   ```bash
   npm run dev
   ```

3. **Build para produção:**
   ```bash
   npm run build
   ```

4. **Preview do build:**
   ```bash
   npm run preview
   ```

## 🔑 Credenciais de Teste

- **Usuário comum:** qualquer e-mail (ex: `usuario@email.com`)
- **Administrador:** e-mail contendo "admin" (ex: `admin@email.com`)
- **Senha:** qualquer senha

## 📱 Páginas e Rotas

- `/login` - Tela de autenticação
- `/map` - Mapa interativo com problemas
- `/report` - Formulário de cadastro de problema
- `/dashboard` - Painel administrativo (apenas admin)
- `/profile` - Perfil e histórico do usuário

## 🎯 Tipos de Problemas

1. 🚧 Buraco na via
2. 💡 Iluminação deficiente
3. 🚦 Semáforo quebrado
4. 🏗️ Calçada irregular
5. 🚸 Sinalização danificada
6. 🗑️ Acúmulo de lixo
7. ⚙️ Outros

## 📊 Status dos Problemas

- **Pendente** - Aguardando análise
- **Em andamento** - Sendo resolvido
- **Resolvido** - Problema solucionado

## 🎮 Sistema de Gamificação

O aplicativo incentiva a participação cidadã através de:
- Níveis baseados em quantidade de reportes
- Conquistas desbloqueáveis
- Estatísticas pessoais
- Badges visuais

## 🌟 Destaques Técnicos

- **Context API** para gerenciamento de estado de autenticação
- **LocalStorage** para persistência de dados sem backend
- **Protected Routes** com verificação de autenticação e permissões
- **Responsive Design** com Tailwind CSS
- **Animações performáticas** com Framer Motion
- **Mapas interativos** com Leaflet
- **Gráficos dinâmicos** com Recharts
- **Componentes modulares** e reutilizáveis

## 📝 Notas

- Os dados são armazenados localmente no navegador (localStorage)
- A autenticação é simulada para fins de demonstração
- O mapa usa OpenStreetMap (gratuito, sem necessidade de API key)
- Todos os ícones são do pacote Lucide React

## 🎨 Paleta de Cores

- **Primary (Azul):** #3B82F6
- **Warning (Amarelo):** #FBBF24
- **Success (Verde):** #10B981
- **Danger (Vermelho):** #EF4444
- **Background:** #F3F4F6

## 📄 Licença

Este é um projeto de demonstração desenvolvido para fins educacionais.

---

**Desenvolvido com ❤️ para uma cidade melhor!**
