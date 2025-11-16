# 🎵 Music Player PWA

Progressive Web App de player de música com recursos avançados de equalização, modo offline e arquitetura de microserviços.

![Node.js](https://img.shields.io/badge/Node.js-20-green)
![React](https://img.shields.io/badge/React-18.2-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5.3-blue)
![Docker](https://img.shields.io/badge/Docker-Compose-blue)

## 🚀 Features

### Player de Música
- ▶️ Player completo com controles de reprodução
- 🔀 Modo shuffle e repeat (none/one/all)
- 📱 Interface responsiva e moderna
- 🎨 Visualização em tempo real do estado de reprodução

### Equalizer Visual
- 🎚️ 10 bandas de equalização (60Hz - 16kHz)
- 📊 Visualização de frequências em tempo real
- 🎭 Presets pré-configurados (Rock, Pop, Jazz, Classical, Bass, Treble)
- 🔧 Customização manual de todas as bandas

### Modo Offline
- 💾 Cache inteligente com Service Workers
- 📦 Armazenamento local com IndexedDB
- 🔄 Sincronização automática quando online
- 🌐 Funciona 100% offline após primeiro carregamento

### PWA (Progressive Web App)
- 📲 Instalável em desktop e mobile
- 🚀 Carregamento rápido e otimizado
- 🔔 Notificações (futuro)
- 📴 Funciona offline

## 🏗️ Arquitetura

### Microserviços

```
music-player-pwa/
├── backend/          # API REST (Node.js + TypeScript)
│   ├── src/
│   │   ├── controllers/  # Controladores de rotas
│   │   ├── routes/       # Definição de endpoints
│   │   ├── services/     # Lógica de negócio
│   │   ├── middleware/   # Middlewares (validação, errors)
│   │   ├── types/        # Tipos TypeScript
│   │   └── config/       # Configurações
│   └── tests/        # Testes unitários e integração
│
├── frontend/         # React PWA (React + TypeScript)
│   ├── src/
│   │   ├── components/   # Componentes React
│   │   ├── services/     # APIs e serviços
│   │   ├── hooks/        # Custom React hooks
│   │   ├── store/        # Estado global (Zustand)
│   │   ├── utils/        # Utilitários
│   │   └── types/        # Tipos TypeScript
│   └── tests/        # Testes unitários
│
└── docker-compose.yml  # Orquestração dos serviços
```

### Stack Tecnológica

#### Backend
- **Node.js 20** - Runtime JavaScript
- **Express 4** - Framework web
- **TypeScript 5** - Tipagem estática
- **Jest** - Framework de testes
- **Joi** - Validação de dados
- **Multer** - Upload de arquivos
- **Helmet** - Segurança HTTP
- **CORS** - Cross-Origin Resource Sharing

#### Frontend
- **React 18** - Biblioteca UI
- **TypeScript 5** - Tipagem estática
- **Vite** - Build tool
- **Zustand** - Gerenciamento de estado
- **Web Audio API** - Processamento de áudio
- **IndexedDB (idb)** - Banco de dados local
- **Vitest** - Framework de testes
- **Vite PWA Plugin** - Service Workers

#### DevOps
- **Docker** - Containerização
- **Docker Compose** - Orquestração
- **Nginx** - Servidor web (frontend)
- **Makefile** - Automação de tarefas

## 📋 Pré-requisitos

- **Node.js 20+** (para desenvolvimento local)
- **Docker e Docker Compose** (para produção)
- **npm ou yarn** (gerenciador de pacotes)

## 🔧 Instalação

### Desenvolvimento Local

1. **Clone o repositório**
```bash
git clone https://github.com/seu-usuario/music-player-pwa.git
cd music-player-pwa
```

2. **Instale as dependências**
```bash
make install
```

Ou manualmente:
```bash
cd backend && npm install
cd ../frontend && npm install
```

3. **Configure as variáveis de ambiente**

Backend (.env):
```bash
cd backend
cp .env.example .env
```

Frontend (.env):
```bash
cd frontend
cp .env.example .env
```

4. **Inicie o ambiente de desenvolvimento**
```bash
# Backend (porta 3001)
cd backend
npm run dev

# Frontend (porta 5173)
cd frontend
npm run dev
```

### Docker (Produção)

1. **Build e start com Docker Compose**
```bash
make start
```

Ou manualmente:
```bash
docker-compose up -d
```

2. **Acesse a aplicação**
- Frontend: http://localhost
- Backend API: http://localhost:3001

## 🧪 Testes

### Executar todos os testes
```bash
make test
```

### Backend
```bash
make test-backend
# ou
cd backend && npm test
```

### Frontend
```bash
make test-frontend
# ou
cd frontend && npm test
```

### Coverage
```bash
cd backend && npm run test -- --coverage
cd frontend && npm run test:coverage
```

## 📡 API Endpoints

### Songs

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| GET | `/api/songs` | Lista todas as músicas |
| GET | `/api/songs/:id` | Busca música por ID |
| POST | `/api/songs` | Cria nova música (com upload) |
| PUT | `/api/songs/:id` | Atualiza música |
| DELETE | `/api/songs/:id` | Remove música |

### Playlists

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| GET | `/api/playlists` | Lista todas as playlists |
| GET | `/api/playlists/:id` | Busca playlist por ID |
| POST | `/api/playlists` | Cria nova playlist |
| PUT | `/api/playlists/:id` | Atualiza playlist |
| DELETE | `/api/playlists/:id` | Remove playlist |
| POST | `/api/playlists/:id/songs/:songId` | Adiciona música à playlist |
| DELETE | `/api/playlists/:id/songs/:songId` | Remove música da playlist |

### Exemplos de Requisições

**Criar música:**
```bash
curl -X POST http://localhost:3001/api/songs \
  -F "title=My Song" \
  -F "artist=Artist Name" \
  -F "duration=180" \
  -F "file=@/path/to/song.mp3"
```

**Criar playlist:**
```bash
curl -X POST http://localhost:3001/api/playlists \
  -H "Content-Type: application/json" \
  -d '{
    "name": "My Playlist",
    "description": "Awesome songs",
    "songs": []
  }'
```

## 🎨 Recursos do Frontend

### Web Audio API

O player utiliza a Web Audio API para processamento avançado de áudio:
- **Audio Context** - Contexto de processamento
- **Gain Node** - Controle de volume
- **Biquad Filters** - Equalização (10 bandas)
- **Analyser Node** - Visualização de frequências

### Service Workers

Cache estratégico para modo offline:
- **NetworkFirst** - API calls (com fallback para cache)
- **CacheFirst** - Arquivos de áudio
- **Precache** - Assets estáticos

### IndexedDB

Armazenamento local estruturado:
- **songs** - Cache de músicas
- **playlists** - Cache de playlists
- **audioFiles** - Arquivos de áudio para offline

## 🔐 Segurança

- **Helmet** - Headers de segurança HTTP
- **CORS** - Controle de origem cruzada
- **Rate Limiting** - Proteção contra abuse
- **Joi Validation** - Validação de entrada
- **File Type Validation** - Upload apenas de áudio
- **Size Limits** - Limite de 50MB por arquivo

## 🚀 Deploy

### Docker Swarm
```bash
docker stack deploy -c docker-compose.yml music-player
```

### Kubernetes
```bash
# Criar deployment do backend
kubectl apply -f k8s/backend-deployment.yaml

# Criar deployment do frontend
kubectl apply -f k8s/frontend-deployment.yaml
```

### Variáveis de Ambiente - Produção

**Backend:**
```env
NODE_ENV=production
PORT=3001
CORS_ORIGIN=https://seu-dominio.com
MAX_FILE_SIZE=52428800
UPLOAD_PATH=/app/uploads
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
```

**Frontend:**
```env
VITE_API_URL=https://api.seu-dominio.com/api
```

## 📊 Monitoramento

### Logs
```bash
# Todos os serviços
make logs

# Apenas backend
make logs-backend

# Apenas frontend
make logs-frontend
```

### Health Checks
- Backend: http://localhost:3001/health
- Frontend: http://localhost

## 🛠️ Comandos Úteis

```bash
# Instalação
make install           # Instala dependências

# Desenvolvimento
make dev              # Inicia ambiente dev com Docker

# Produção
make build            # Build das imagens Docker
make start            # Inicia containers em produção
make stop             # Para containers
make clean            # Limpa containers e volumes

# Testes
make test             # Roda todos os testes
make test-backend     # Testa apenas backend
make test-frontend    # Testa apenas frontend

# Logs
make logs             # Mostra logs de todos os serviços
```

## 🤝 Contribuindo

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/amazing-feature`)
3. Commit suas mudanças (`git commit -m 'Add amazing feature'`)
4. Push para a branch (`git push origin feature/amazing-feature`)
5. Abra um Pull Request

## 📝 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

## 👨‍💻 Autor

Desenvolvido com ❤️ usando TypeScript, React e Node.js

## 🎯 Roadmap

- [ ] Autenticação de usuários
- [ ] Letras de músicas sincronizadas
- [ ] Integração com Spotify/YouTube
- [ ] Compartilhamento de playlists
- [ ] Modo colaborativo
- [ ] Análise de preferências musicais
- [ ] Recomendações baseadas em ML
- [ ] Suporte a podcasts
- [ ] Chromecast/AirPlay
- [ ] Temas customizáveis

## 📞 Suporte

Para suporte, abra uma [issue](https://github.com/seu-usuario/music-player-pwa/issues) no GitHub.

---

⭐ Se este projeto foi útil, considere dar uma estrela!
